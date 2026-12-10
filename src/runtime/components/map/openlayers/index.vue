<template>
	<div class="component-ui-map-openlayer component-ui-map-engine" :class="{'tag-user-position': userCoord.length}">
		<div class="map" ref="refMap"></div>
		<div style="display:none">
			<div class="user-position-marker" ref="refUserPosition"></div>
		</div>
		<slot />
	</div>
</template>

<script setup>
// import 'ol/ol.css';

// Imports
	// Vue
	import { ref, watch, onMounted, inject } from 'vue';

	// Pinia store
	import { storeToRefs } from 'pinia';
	import { MAP_STORE_KEY } from '../store';

	// Openlayers
	import Feature from 'ol/Feature.js';
	import Point from 'ol/geom/Point.js';
	import {
		Circle as CircleStyle,
		Fill,
		Style,
		Text,
		Icon
	} from 'ol/style.js';
	import { Cluster, OSM, Vector as VectorSource } from 'ol/source.js';
	import { Tile as TileLayer, Vector as VectorLayer, VectorTile as VectorTileLayer } from 'ol/layer.js';
	import { boundingExtent } from 'ol/extent.js';
	import Overlay from 'ol/Overlay.js';

	import Map from 'ol/Map.js';
	import View from 'ol/View.js';
	import { fromLonLat, toLonLat  } from 'ol/proj.js';
	import {
		defaults as defaultInteractions,
		MouseWheelZoom as mouseWheelZoomInteraction,
		DragPan
	} from 'ol/interaction.js';
	import { platformModifierKeyOnly } from 'ol/events/condition.js';
	import Kinetic from 'ol/Kinetic.js';


// Data
	const emit = defineEmits(['initialized', 'mapClick']);
	const refMap = ref(null);
	const refUserPosition = ref(null);
	let map = null;
	let view = null;
	let interactions = null;
	let mouseWheelInt = null;
	let initialized = false;
	let features = [];
	let cluster = null;
	let markersSource = null;
	let userPositionMarker = null;

	// Marker styles: base ones by state (default, active, disabled), own icons by src, clusters by size
	const styleCache = {};

	// Store of this map instance, provided by ui-map
	const store = inject(MAP_STORE_KEY);
	const {
		cameraDuration,
		requestCoordChange,
		coord,
		requestZoomChange,
		zoom,
		zoomMin,
		zoomMax,
		deviceZoom,
		markers,
		disabledMarkers,
		markerImage,
		markerActiveImage,
		markerDisabledImage,
		selectedMarker,
		clusterColor,
		disabledClusterColor,
		clusterMinDistance,
		clusterDistance,
		tilesStyle,
		userCoord
	} = storeToRefs(store);

	watch(() => selectedMarker.value, (v) => {
		redrawMarkers();
	});

	watch(() => disabledMarkers.value, (v) => {
		redrawMarkers();
	});

	// New markers list: features are replaced, the map and its view stay
	watch(markers, () => {
		if (!markersSource) return;

		cacheMarkerStyles();
		features = createMarkers();
		markersSource.clear(true);
		markersSource.addFeatures(features);

		// Selected marker that is not in the new list is dropped
		if (selectedMarker.value && !getMarkerData(selectedMarker.value.id)) store.setSelectedMarker(null);
	});

	// Watch coord or zoom change
	watch([requestCoordChange, requestZoomChange], () => {
		if (!requestCoordChange.value && !requestZoomChange.value) return;

		const options = {
			duration: cameraDuration.value
		};

		if (requestCoordChange.value) options.center = fromLonLat(coord.value);
		if (requestZoomChange.value) options.zoom = zoom.value;

		view.animate(options, () => {
			requestCoordChange.value = false;
			requestZoomChange.value = false;
		});
	});

	// Watch user coord
	watch(userCoord, (v) => {
		userPositionMarker.setPosition(fromLonLat(v));
	});

	// // Watch zoom
	// watch(zoom, (v) => {
	// 	const currentZoom = view.getZoom();

	// 	if (currentZoom === v) return;

	// 	if (initialized)
	// 		view.animate({
	// 			zoom: v,
	// 			duration: 300
	// 		});
	// 	else
	// 		view.setZoom(v);
	// });

	const payload = {
		store,
	};

// Methods
	function getMarkerData(id) {
		let result = null;

		if (id !== null) {
			for (let item of markers.value) {
				if (item.id === id) {
					result = item;
					break;
				}
			}
		}

		return result;
	}

	/** Forced markers redraw */
	async function redrawMarkers() {
		await cluster.setStyle(cluster.getStyle());
	}

	/**
	 * Create markers
	 * @returns {array} - features array (markers)
	 */
	function createMarkers() {
		const result = [];

		for (let item of markers.value) {
			const feature = new Feature(new Point(fromLonLat(item.coord)));

			// Add payload data to markers
			feature.attributes = { 
				id: item.id, 
				marker: item?.marker || 'default',
				markerActive: item?.markerActive || 'active', 
				markerDisabled: item?.markerDisabled || 'disabled'
			};

			result.push(feature);
		}

		return result;
	}

	/**
	 * Create icon style. Open Layers loads an icon only when it is drawn for the first time and draws
	 * nothing in that frame, so the marker blinks when it gets an icon not shown before (the active one
	 * on click). The icon is loaded at once instead
	 * @param {string} src - icon url
	 * @returns {Style}
	 */
	function createIconStyle(src) {
		const style = new Style({ image: new Icon({ src }) });

		style.getImage().load();

		return style;
	}

	/** Cache styles of markers own icons */
	function cacheMarkerStyles() {
		for (let item of markers.value) {
			for (let src of [item?.marker, item?.markerActive, item?.markerDisabled]) {
				if (src && !(src in styleCache)) styleCache[src] = createIconStyle(src);
			}
		}
	}

	/**
	 * Create cluster
	 * @property {array} - features array (markers)
	 * @returns {VectorLayer} - Open Layers VectorLayer that work as cluster
	 */
	function createCluster(features) {
		markersSource = new VectorSource({
			features // Markers
		});

		const clusterSource = new Cluster({
			minDistance: clusterMinDistance.value,
			distance: clusterDistance.value,
			source: markersSource
		});

		// Cache markers
		if (markerImage.value) {
			styleCache.default = createIconStyle(markerImage.value);
			styleCache.active = markerActiveImage.value ? createIconStyle(markerActiveImage.value) : styleCache.default;
			styleCache.disabled = markerDisabledImage.value ? createIconStyle(markerDisabledImage.value) : styleCache.default;
		} else {
			styleCache.default = new Style({
				image: new CircleStyle({
					radius: 14,
					fill: new Fill({ color: 'red' })
				})
			});
			styleCache.active = new Style({
				image: new CircleStyle({
					radius: 14,
					fill: new Fill({ color: 'green' })
				})
			});
			styleCache.disabled = new Style({
				image: new CircleStyle({
					radius: 14,
					fill: new Fill({ color: 'gray' })
				})
			});
		}

		cacheMarkerStyles();

		// Markers style function
		function style(feature) {
			const allFeatures = feature.get('features');
			const size = allFeatures.length;

			let style;

			// If one
			if (size == 1) {
				const markerAttr = allFeatures[0].attributes;
				const isDisabled = disabledMarkers.value.includes(markerAttr.id);
				const isSelected = markerAttr.id === selectedMarker.value?.id;

				style = styleCache[isSelected ? markerAttr.markerActive : (isDisabled ? markerAttr.markerDisabled : markerAttr.marker)];
			
			// If cluster
			} else {
				let isDisabled = true;

				// Check if all cluster markers is disabled
				for (let item of allFeatures) {
					if (!disabledMarkers.value.includes(item.attributes.id)) {
						isDisabled = false;
						break;
					}
				}

				const cacheId = size + (isDisabled ? 'd' : '');

				// Have cache
				if (styleCache[cacheId]) {
					style = styleCache[cacheId];
				// No cache
				} else {
					style = new Style({
						image: new CircleStyle({
							radius: 14,
							fill: new Fill({
								color: isDisabled ? disabledClusterColor.value : clusterColor.value,
							}),
						}),
						text: new Text({
							font: '14px Arial, sans-serif',
							text: size.toString(),
							fill: new Fill({
								color: '#fff',
							}),
						}),
					});

					styleCache[cacheId] = style;
				}
			}

			return style;
		}

		return new VectorLayer({
			source: clusterSource,
			style
		});
	}

	/**
	 * Create tiles layer: vector tiles when tilesStyle is set, OSM raster tiles otherwise.
	 * Own className renders tiles in a separate canvas, so tiles can be styled without affecting markers
	 */
	function createTilesLayer() {
		if (!tilesStyle.value) {
			return new TileLayer({
				className: 'ui-map-tiles',
				source: new OSM(),
			});
		}

		const layer = new VectorTileLayer({
			className: 'ui-map-tiles',
			declutter: true,
		});

		// Loaded on demand, so projects with raster tiles do not download it
		import('ol-mapbox-style').then(({ applyStyle, applyBackground }) => {
			applyStyle(layer, tilesStyle.value);
			applyBackground(layer, tilesStyle.value);
		}).catch((err) => {
			console.error('ui-map: failed to apply tiles style', err);
		});

		return layer;
	}

	/** Init map */
	function initMap() {
		features = createMarkers();

		cluster = createCluster(features);

		const raster = createTilesLayer();

		view = new View({
			center: fromLonLat(coord.value),
			zoom: zoom.value,
			minZoom: zoomMin.value,
			maxZoom: zoomMax.value,
			enableRotation: false,
		});

		interactions = defaultInteractions({
			mouseWheelZoom: false,
			dragPan: false
		});

		interactions.extend([
			new DragPan({
				kinetic: new Kinetic(-0.005, 0.05, 100),
				condition(e) {
					if (e.originalEvent.pointerType !== 'touch') return true;

					return deviceZoom.value || this.getPointerCount() === 2;
					//return this.getPointerCount() === 2 || platformModifierKeyOnly(event);
				},
			})
		]);

		// Create map
		map = new Map({
			layers: [raster, cluster],
			target: refMap.value,
			interactions,
			view,
			projection: 'EPSG:3857',
			controls: []
		});

		// Add user position marker
		userPositionMarker = new Overlay({
			position: fromLonLat(coord.value),
			positioning: 'center-center',
			element: refUserPosition.value,
			stopEvent: false,
		});
		map.addOverlay(userPositionMarker);

		// Add mouse wheel interaction
		mouseWheelInt = new mouseWheelZoomInteraction({
			condition(e) {
				return deviceZoom.value || platformModifierKeyOnly(e);
			}
		});
		map.addInteraction(mouseWheelInt);

		// Watch map zoom
		let t;
		view.on('change:resolution', (e) => {
			clearTimeout(t);
			t = setTimeout(() => {
				store.setZoom(view.getZoom());
			}, 50);
		});

		// Handle map marker click
		map.on('click', (e) => {
			const coords = toLonLat(e.coordinate);
			const longitude = coords[0];
			const latitude = coords[1];

			emit('mapClick', {latitude, longitude});
			
			cluster.getFeatures(e.pixel).then((clickedFeatures) => {
				let clickedOnMarker = false;

				if (clickedFeatures.length) {
					const features = clickedFeatures[0].get('features'); // Get clustered Coordinates

					if (features.length > 1) {
						// Zoom in
						const extent = boundingExtent(
							features.map((r) => r.getGeometry().getCoordinates()),
						);

						map.getView().fit(extent, { duration: 1000, padding: [100, 150, 100, 150] });
					// Save marker id if clicked on marker
					} else if (features.length == 1) {
						store.setSelectedMarker(getMarkerData(features[0].attributes.id));
						clickedOnMarker = true;
					}
				}

				if (!clickedOnMarker) store.setSelectedMarker(null);
			});
		});

		map.on('loadend', () => { 
			if (initialized) return;

			initialized = true;
			emit('initialized', payload);
		});
	}

// Hooks
	onMounted(() => {
		initMap();
	});
</script>

<style lang="less">
@import (less) '../../styles/components.less';
@com-user-position-color: @ui-map-user-position-color;
@com-tiles-filter: @ui-map-tiles-filter;

@keyframes pulsar {
	from {
		transform: scale(1);
		opacity: 0;
	}

	50% { opacity: 0.7; }

	to {
		transform: scale(2);
		opacity: 0;
	}
}

@keyframes pulsar-base {
	from { transform: scale(1); }
	50% { transform: scale(0.95); }
	to { transform: scale(1); }
}

.mix-pulsar(@com-pulsar-size: 18px, @com-pulsar-color: @com-user-position-color) {
	@com-pulsar-duration: 2s;

	pointer-events: none;
	width: @com-pulsar-size;
	height: @com-pulsar-size;

	&:before {
		content: '';

		transform-origin: 50% 50%;

		opacity: 0;
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;

		border-radius: 50%;

		background: @com-pulsar-color;

		animation-name: pulsar;
		animation-duration: @com-pulsar-duration;
		animation-iteration-count: infinite;
		animation-timing-function: linear;
		animation-fill-mode: forwards;
		animation-delay: 0.7s;
	}

	&:after {
		content: '';

		transform-origin: 50% 50%;
		opacity: 0.9;

		box-sizing: border-box;
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;

		border-radius: 50%;
		border: 2px solid #fff;
		background: @com-pulsar-color;

		animation-name: pulsar-base;
		animation-duration: @com-pulsar-duration;
		animation-iteration-count: infinite;
		animation-timing-function: linear;
		animation-fill-mode: forwards;
		animation-delay: 0.7s;
	}
}

.component-ui-map-openlayer {
	position: relative;

	.map {
		position: absolute;
		inset: 0;
		background: #add19e;
	}

	.ui-map-tiles {
		filter: @com-tiles-filter;
	}

	.user-position-marker {
		.mix-pulsar;

		display: none;
	}

	&.tag-user-position {
		.user-position-marker {
			display: block;
		}
	}
}
</style>