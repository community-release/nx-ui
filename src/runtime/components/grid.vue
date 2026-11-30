<template>
	<section class="component-ui component-ui-grid" :class="getClasses" :style="getStyle">
		<slot></slot>
	</section>
</template>

<script setup>
// Imports
	import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

// Data
	const props = defineProps({
		textAlign: {
			type: String,
			default: 'left',
		},
		gap: {
			type: [String, Object],
			default: 'var(--ui-space-m)',
		},
		gridTemplateColumns: {
			type: [String, Object],
			default: '',
		},
		gapTop: {
			type: [Boolean, String],
			default: false,
		},
		gapBottom: {
			type: [Boolean, String],
			default: false,
		},
	});

	const windowWidth = ref(999999);
	let timeout = null;

// Computed
	const computedGap = computed(() => resolveBreakpoint(props.gap));
	const computedGridTemplateColumns = computed(() => resolveBreakpoint(props.gridTemplateColumns));

	const getClasses = computed(() => [
		'tag-text-' + props.textAlign,
	]);

	const getStyle = computed(() => {
		const r = {};
		const padding = computedGap.value.split(' ')[0];

		r['grid-gap'] = computedGap.value;

		if (computedGridTemplateColumns.value) {
			r['grid-template-columns'] = computedGridTemplateColumns.value;
		}

		if (props.gapTop === true) {
			r['padding-top'] = padding;
		}

		if (props.gapBottom === true) {
			r['padding-bottom'] = padding;
		}

		return r;
	});

// Methods
	/**
	 * Pick value for current window width from object like { default: '1fr', 768: '1fr 1fr' }
	 * @param {string|object} value
	 * @returns {string}
	 */
	function resolveBreakpoint(value) {
		if (typeof value !== 'object' || value === null) {
			return value;
		}

		const breakpoints = Object.keys(value)
			.filter(key => key !== 'default')
			.map(key => key >> 0)
			.sort((a, b) => a - b);

		const breakpoint = breakpoints.find(width => windowWidth.value < width);

		return value[breakpoint === undefined ? 'default' : breakpoint + ''];
	}

	function handleResize() {
		clearTimeout(timeout);
		timeout = setTimeout(onResize, 250);
	}

	function onResize() {
		windowWidth.value = window.innerWidth;
	}

// Hooks
	onMounted(() => {
		handleResize();

		window.addEventListener('resize', handleResize);
		window.addEventListener('orientationchange', handleResize);
	});

	onBeforeUnmount(() => {
		clearTimeout(timeout);

		window.removeEventListener('resize', handleResize);
		window.removeEventListener('orientationchange', handleResize);
	});
</script>

<style lang="less">
.component-ui-grid {
	display: grid;

	&.tag-text-center {
		text-align: center;
	}

	&.tag-text-left {
		text-align: left;
	}

	&.tag-text-right {
		text-align: right;
	}
}
</style>