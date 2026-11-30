import { describe, test, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils'
import C from '../../src/runtime/components/grid.vue';

describe('grid component', async () => {
	const wrapper = mount(C, {
		props: {
			gap: '1rem',
			gridTemplateColumns: '1fr 1fr',
			textAlign: 'center'
		}
	});
	const html = wrapper.html();

	test('Component is mounted', async () => {
    	expect(html, 'component html is not found').toContain('grid');
	});

	test('gap', async () => {
    	expect(html, 'gap is not set').toContain('grid-gap: 1rem');
	});

	test('gridTemplateColumns', async () => {
		expect(html, 'grid-template-columns is not set').toContain('grid-template-columns: 1fr 1f');
	});

	test('gapTop', async () => {
		const wrapper = mount(C, {
			props: {
				gapTop: true,
			}
		});
		const html = wrapper.html();

		expect(html, 'gapTop is not set').toContain('padding-top');
	});

	test('gapBottom', async () => {
		const wrapper = mount(C, {
			props: {
				gapBottom: true,
			}
		});
		const html = wrapper.html();

		expect(html, 'gapTop is not set').toContain('padding-bottom');
	});

	test('textAlign', async () => {
		expect(html, 'textAlign is not set').toContain('tag-text-center');
	});

	test('removes window listeners on unmount', async () => {
		const addSpy = vi.spyOn(window, 'addEventListener');
		const removeSpy = vi.spyOn(window, 'removeEventListener');
		const wrapper = mount(C);
		const added = addSpy.mock.calls.filter(([type]) => type === 'resize').map(([, fn]) => fn);

		wrapper.unmount();

		const removed = removeSpy.mock.calls.filter(([type]) => type === 'resize').map(([, fn]) => fn);

		expect(added.length, 'resize listener is not added').toBe(1);
		expect(removed, 'resize listener is not removed').toContain(added[0]);

		addSpy.mockRestore();
		removeSpy.mockRestore();
	});
});
