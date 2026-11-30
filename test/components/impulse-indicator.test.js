import { describe, test, expect } from 'vitest';
import { mount } from '@vue/test-utils'
import C from '../../src/runtime/components/impulse-indicator.vue';

describe('impulse-indicator component', async () => {
	test('Component is mounted', async () => {
		const wrapper = mount(C);
		const html = wrapper.html();

    	expect(html, 'component html is not found').toContain('impulse-indicator');
	});

	test('impulse adds item and emits reset', async () => {
		const wrapper = mount(C);

		await wrapper.setProps({ impulse: { left: 10, top: '50%' } });

		const item = wrapper.find('.impulse');

		expect(item.exists(), 'impulse item is not rendered').toBe(true);
		expect(item.attributes('style'), 'left should get px unit').toContain('left: 10px');
		expect(item.attributes('style'), 'top should keep % unit').toContain('top: 50%');
		expect(wrapper.emitted('update:impulse')?.[0], 'update:impulse is not emitted').toEqual([false]);
	});
});
