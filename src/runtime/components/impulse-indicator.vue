<template>
	<div class="component-ui component-ui-impulse-indicator">
		<transition-group name="impulse" tag="span">
			<span 
				v-for="item in impulseArray" 
				:key="item.id" 
				class="impulse"
				:style="{
					top: item.top, 
					left: item.left, 
					background: item.background, 
					'animation-duration': item?.duration || '0.8s',
					'animation-timing-function': item?.ease || 'ease-in-out',
				}"
			></span>
		</transition-group>
	</div>
</template>

<script setup>
// Imports
	import { ref, watch, onBeforeUnmount } from 'vue';

// Data
	const props = defineProps({
		impulse: {
			type: [Object, Boolean],
			default: false,
		},
	});

	const emit = defineEmits(['update:impulse']);

	const impulseArray = ref([]);
	const timeouts = new Set();

// Watch
	watch(() => props.impulse, (options) => {
		if (options) {
			emit('update:impulse', false);
			addImpulse(options);
		}
	});

// Methods
	/**
	 * Add css unit if value has none
	 * @param {number|string} value
	 * @returns {string}
	 */
	function toCssSize(value) {
		const s = value.toString();

		return (s.indexOf('px') === -1 && s.indexOf('%') === -1) ? s + 'px' : s;
	}

	function addImpulse(impulse) {
		const id = Math.random().toString(36).slice(2, 11);
		const options = Object.assign({
			background: '#000',
		}, impulse, { id });

		if ('event' in options) {
			const target = ('target' in options) ? options.target : options.event.target;
			const rect = target.getBoundingClientRect();

			options.left = options.event.clientX - rect.left;
			options.top = options.event.clientY - rect.top;
		}

		options.left = toCssSize(options.left);
		options.top = toCssSize(options.top);

		impulseArray.value.push(options);

		const timeout = setTimeout(() => {
			timeouts.delete(timeout);
			impulseArray.value = impulseArray.value.filter(item => item.id !== id);
		}, 2000);

		timeouts.add(timeout);
	}

// Hooks
	onBeforeUnmount(() => {
		timeouts.forEach(clearTimeout);
		timeouts.clear();
	});
</script>

<style lang="less">
.component-ui-impulse-indicator {
	@keyframes impulse {
		0% {
			opacity: 0;
			transform: translate3d(-50%, -50%, 0) scale(0.01);
		}
		10% {
			opacity: 0.06;
		}
		30% {
			opacity: 0.12;
		}
		90% {
			opacity: 0.05;
			transform: translate3d(-50%, -50%, 0) scale(1);
		}
		100% {
			opacity: 0;
		}
	}

	overflow: hidden;
	position: absolute;
	top: 0;
	bottom: 0;
	left: 0;
	right: 0;
	pointer-events: none;

	.impulse {
		transform-origin: 50% 50%;
		transform: translate3d(-50%, -50%, 0);
		opacity: 1;

		position: absolute;
		top: 50%;
		left: 50%;

		padding-bottom: 200%;
		width: 200%;

		border-radius: 50%;
		background: #000811;

		pointer-events: none;

		animation: 0.8s ease-in-out 1 both impulse;
	}
}
</style>