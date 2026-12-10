<template>
	<section class="component-ui-map">
		<component :is="mapEngines[props.engine]" @initialized="emit('initialized', $event)" @mapClick="emit('mapClick', $event)">
			<slot :store="store"></slot>
			<div class="slot-row">
				<slot name="row" :store="store"></slot>
			</div>
		</component>
	</section>
</template>

<script setup>
import { watch, computed, defineAsyncComponent, provide, useId, onUnmounted } from 'vue';
import { createMapStore, disposeMapStore, MAP_STORE_KEY } from './store';
import comProps from '#build/ui.map.mjs';

// // Data
// Each map has own store, so several maps can be used on the same page
const store = createMapStore(useId());
provide(MAP_STORE_KEY, store);
onUnmounted(() => disposeMapStore(store));
const emit = defineEmits(['initialized', 'mapClick']);

const mapEngines = {
	openlayers: defineAsyncComponent(() => import(`./openlayers/index.vue`))
};

const props = defineProps({
	engine: {
		default: 'openlayers',
		type: String
	},
	height: {
		default: '400px',
		type: String
	},
	maxHeight: {
		default: 'none',
		type: String
	},
	coord: {
		default() { return [13.689167, 47.394167] }, // Riga
		type: Array,
	},
	zoom: {
		default: comProps.zoom,
		type: [Number, String],
	},
	zoomMin: {
		default: comProps.zoomMin,
		type: [Number, String],
	},
	zoomMax: {
		default: comProps.zoomMax,
		type: [Number, String],
	},
	deviceZoom: {
		default: false,
		type: Boolean
	},
	markers: {
		default: () => [],
		type: Array
	},
	disabledMarkers: {
		default: () => [],
		type: Array
	},
	markerImage: {
		default: '',
		type: String
	},
	markerActiveImage: {
		default: '',
		type: String
	},
	markerDisabledImage: {
		default: '',
		type: String
	},
	clusterColor: {
		default: comProps.clusterColor,
		type: String
	},
	disabledClusterColor: {
		default: comProps.disabledClusterColor,
		type: String
	},
	/**
	 * Min distance between clusters
	 */
	clusterMinDistance: {
		default: 15,
		type: Number
	},
	/**
	 * Distance(in px) between points when they start group in cluster
	 */
	clusterDistance: {
		default: 30,
		type: Number
	},
	/**
	 * Vector tiles style (MapLibre/Mapbox style URL or object).
	 * When not set, OpenStreetMap raster tiles are used
	 */
	tilesStyle: {
		default: null,
		type: [String, Object]
	},
});

store.coord = props.coord;
store.zoom = props.zoom;
store.zoomMin = props.zoomMin;
store.zoomMax = props.zoomMax;
store.deviceZoom = props.deviceZoom;
store.markers = props.markers;
store.markerImage = props.markerImage;
store.markerActiveImage = props.markerActiveImage;
store.markerDisabledImage = props.markerDisabledImage;
store.clusterColor = props.clusterColor;
store.disabledClusterColor = props.disabledClusterColor;
store.clusterMinDistance = props.clusterMinDistance;
store.clusterDistance = props.clusterDistance;
store.tilesStyle = props.tilesStyle;

// New markers list redraws markers, the map and its view stay
watch(() => props.markers, (v) => {
	store.setMarkers(v);
});

watch(() => props.disabledMarkers, (v) => {
	store.setDisabledMarkers(v);
}, {immediate: true});
</script>

<style lang="less">
@com-content-width: var(--ui-content-width);

@com-space-m: var(--ui-space-m);
@com-space-xs: var(--ui-space-xs);

.component-ui-map {
	--ui-map-padding: @com-space-m;

	position: relative;
	height: v-bind(height);
	max-height: v-bind(maxHeight);

	.component-ui-map-engine {
		position: absolute;
		inset: 0;
	}

	.slot-row {
		pointer-events: none; 

		position: relative;
		margin: 0 auto;
		padding: 0 @com-space-m;
		width: 100%;
		max-width: @com-content-width;
		min-width: 320px;

		height: 100%;

		* {
			pointer-events: auto; 
		}
	}
}

@media only screen and (max-width: 620px) {
	.component-ui-map {
		--ui-map-padding: @com-space-xs;
	}
}
</style>