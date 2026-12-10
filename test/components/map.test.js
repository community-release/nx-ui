import { describe, test, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { h } from 'vue';
import { createPinia, setActivePinia } from 'pinia';
import C from '../../src/runtime/components/map/index.vue';

// Open Layers needs canvas: the engine is replaced, the test checks only the map store
vi.mock('../../src/runtime/components/map/openlayers/index.vue', () => ({
	__esModule: true,
	default: {
		setup(props, { slots }) {
			return () => h('div', slots.default?.());
		},
	},
}));

describe('map component', () => {
	let pinia;

	beforeEach(() => {
		pinia = createPinia();
		setActivePinia(pinia);
	});

	const mountMap = async (props) => {
		let store = null;

		const wrapper = mount(C, {
			props,
			global: { plugins: [pinia] },
			slots: {
				default: (slot) => {
					store = slot.store;

					return '';
				},
			},
		});

		await flushPromises();

		return { wrapper, store: () => store };
	};

	test('markers are passed to the map store', async () => {
		const markers = [{ id: 1, coord: [24, 56] }];
		const { store } = await mountMap({ markers });

		expect(store().markers, 'markers are not in the store').toEqual(markers);
	});

	test('new markers list replaces markers in the map store', async () => {
		const { wrapper, store } = await mountMap({ markers: [{ id: 1, coord: [24, 56] }] });
		const markers = [{ id: 2, coord: [25, 57] }, { id: 3, coord: [26, 58] }];

		await wrapper.setProps({ markers });

		expect(store().markers, 'markers are not updated').toEqual(markers);
		expect(store().getMarker(1), 'old marker is still in the store').toBe(null);
	});
});
