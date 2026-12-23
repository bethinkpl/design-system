import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { defineComponent, h, ref } from 'vue';
import ModalPoc from './ModalPoc.vue';
import Button from '../../Buttons/Button';

enableAutoUnmount(afterEach);

const find = (selector: string) => document.querySelector(selector) as HTMLElement;

// Reka starts listening for presses outside in a timeout, so the press that opened it doesn't count.
const settle = async () => {
	await flushPromises();
	await new Promise((resolve) => setTimeout(resolve));
};

const press = async (element: HTMLElement) => {
	element.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }));
	await settle();
};

const pressEscape = async (element: HTMLElement = document.body) => {
	element.dispatchEvent(
		new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
	);
	await settle();
};

const appendLayer = (attributes: Record<string, string>) => {
	const layer = document.createElement('div');
	Object.entries(attributes).forEach(([name, value]) => layer.setAttribute(name, value));
	layer.innerHTML = '<input id="layer-input" />';
	document.body.appendChild(layer);
	return layer;
};

const setup = async (props = {}, slots = {}) => {
	const wrapper = mount(ModalPoc, {
		attachTo: document.body,
		props: { headerTitle: 'Title', ...props },
		slots: { default: () => h('input', { id: 'test-input' }), ...slots },
	});
	await settle();
	return wrapper;
};

describe('ModalPoc', () => {
	beforeEach(() => {
		document.body.innerHTML = '';
	});

	describe('DsModal contract', () => {
		it('keeps the classes and emits footer events', async () => {
			const wrapper = await setup({
				footerPrimaryButtonText: 'Primary',
				footerSecondaryButtonText: 'Secondary',
			});

			const buttons = wrapper
				.findAllComponents(Button)
				.filter((button) => button.element.closest('.ds-modal__footerCtaPrimary'));
			expect(find('.ds-modal .ds-modal__footerCtaPrimary')).not.toBeNull();
			await buttons[0].trigger('click');
			await buttons[1].trigger('click');

			expect(wrapper.emitted('secondary-button-click')).toHaveLength(1);
			expect(wrapper.emitted('primary-button-click')).toHaveLength(1);
		});

		it('passes attributes to the root element', async () => {
			await setup({ class: 'custom', 'data-test-selector': 'modal' });

			expect(find('.ds-modal').classList).toContain('custom');
			expect(find('.ds-modal').dataset.testSelector).toBe('modal');
		});

		it('closes with the X button', async () => {
			const wrapper = await setup();

			find('[data-test-selector="ds-modal__closeButton"]').click();

			expect(wrapper.emitted('close-modal')).toHaveLength(1);
		});

		// Consumers' tests look for the modal right after `mount`.
		it('renders synchronously', () => {
			mount(ModalPoc, { attachTo: document.body, props: { headerTitle: 'Title' } });

			expect(find('.ds-modal')).not.toBeNull();
		});
	});

	describe('closing', () => {
		it('closes on a press on the overlay', async () => {
			const wrapper = await setup();

			await press(find('.ds-modal'));

			expect(wrapper.emitted('close-modal')).toHaveLength(1);
		});

		it('stays open when a press starts inside and ends on the overlay', async () => {
			const wrapper = await setup();

			await press(find('#test-input'));
			find('.ds-modal').click();
			await settle();

			expect(wrapper.emitted('close-modal')).toBeUndefined();
		});

		it('closes on Escape', async () => {
			const wrapper = await setup();

			await pressEscape();

			expect(wrapper.emitted('close-modal')).toHaveLength(1);
		});

		it('leaves visibility to the parent', async () => {
			await setup();

			await pressEscape();

			expect(find('.ds-modal')).not.toBeNull();
		});
	});

	describe('accessibility', () => {
		it('is a dialog labelled by its title', async () => {
			await setup();

			const dialog = find('[role="dialog"]');
			const labelId = dialog.getAttribute('aria-labelledby') as string;
			expect(document.getElementById(labelId)?.textContent).toBe('Title');
		});

		it('focuses the panel on open and gives focus back on close', async () => {
			const trigger = document.createElement('button');
			document.body.appendChild(trigger);
			trigger.focus();

			const wrapper = await setup();
			expect(document.activeElement).toBe(find('[role="dialog"]'));

			wrapper.unmount();
			await settle();
			expect(document.activeElement).toBe(trigger);
		});

		it('keeps focus inside', async () => {
			const outside = document.createElement('button');
			document.body.appendChild(outside);
			await setup();
			find('#test-input').focus();

			outside.focus();

			expect(document.activeElement).toBe(find('#test-input'));
		});
	});

	describe.each<{ name: string; attributes: Record<string, string> }>([
		{ name: 'CKEditor', attributes: { class: 'ck-body-wrapper' } },
		{ name: 'PopOverLegacy', attributes: { class: 'ds-popOverLegacy' } },
		{ name: 'marked layer', attributes: { 'data-ds-modal-foreign-layer': '' } },
	])('foreign layer: $name', ({ attributes }) => {
		it.each(['before', 'after'])('can be used when added %s the modal', async (order) => {
			const layerBefore = order === 'before' && appendLayer(attributes);
			const wrapper = await setup();
			const layer = layerBefore || appendLayer(attributes);
			find('#test-input').focus();

			await press(find('#layer-input'));
			find('#layer-input').focus();

			expect(document.activeElement).toBe(find('#layer-input'));
			expect(layer.hasAttribute('aria-hidden')).toBe(false);
			expect(wrapper.emitted('close-modal')).toBeUndefined();
		});

		it('does not stop the modal from closing on Escape', async () => {
			appendLayer(attributes);
			const wrapper = await setup();

			await pressEscape();

			expect(wrapper.emitted('close-modal')).toHaveLength(1);
		});
	});

	it('keeps a layer hidden when it was hidden before opening', async () => {
		const layer = appendLayer({ 'data-ds-modal-foreign-layer': '', 'aria-hidden': 'true' });

		await setup();

		expect(layer.getAttribute('aria-hidden')).toBe('true');
	});

	it('keeps a layer exposed when a nested modal opens and closes', async () => {
		const page = appendLayer({});
		const layer = appendLayer({ 'data-ds-modal-foreign-layer': '' });
		const isNestedOpen = ref(false);
		await setup(
			{},
			{ default: () => (isNestedOpen.value ? h(ModalPoc, { headerTitle: 'Nested' }) : null) },
		);

		for (const isOpen of [true, false]) {
			isNestedOpen.value = isOpen;
			await settle();

			expect(document.querySelectorAll('.ds-modal')).toHaveLength(isOpen ? 2 : 1);
			expect(layer.hasAttribute('aria-hidden')).toBe(false);
			expect(page.getAttribute('aria-hidden')).toBe('true');
		}
	});

	it('closes on a press on a layer that is not marked', async () => {
		const wrapper = await setup();
		appendLayer({});

		await press(find('#layer-input'));

		expect(wrapper.emitted('close-modal')).toHaveLength(1);
	});

	it('closes an escapable layer first and the modal with the next Escape', async () => {
		const wrapper = await setup();
		const layer = appendLayer({ 'data-ds-modal-foreign-layer': 'escapable' });
		// The way ImageViewerGallery does it: on document, in the capture phase.
		document.addEventListener('keydown', () => layer.remove(), { capture: true, once: true });

		await pressEscape();
		expect(wrapper.emitted('close-modal')).toBeUndefined();

		await pressEscape();
		expect(wrapper.emitted('close-modal')).toHaveLength(1);
	});

	it('does not close when the content has handled Escape itself', async () => {
		const wrapper = await setup();
		find('#test-input').addEventListener('keydown', (event) => event.preventDefault());

		await pressEscape(find('#test-input'));

		expect(wrapper.emitted('close-modal')).toBeUndefined();
	});

	it('closes only the topmost of nested modals', async () => {
		const onOuterClose = vi.fn();
		const isInnerOpen = ref(true);
		const onInnerClose = vi.fn(() => (isInnerOpen.value = false));
		mount(
			defineComponent({
				name: 'NestedModals',
				setup: () => () =>
					h(ModalPoc, { headerTitle: 'Outer', onCloseModal: onOuterClose }, () =>
						isInnerOpen.value
							? h(ModalPoc, { headerTitle: 'Inner', onCloseModal: onInnerClose })
							: 'content',
					),
			}),
			{ attachTo: document.body },
		);
		await settle();

		await pressEscape();
		expect(onInnerClose).toHaveBeenCalledTimes(1);
		expect(onOuterClose).not.toHaveBeenCalled();

		await pressEscape();
		expect(onOuterClose).toHaveBeenCalledTimes(1);
	});

	it('cleans up the page after closing', async () => {
		const wrapper = await setup();
		expect(document.body.style.overflow).toBe('hidden');

		wrapper.unmount();
		await settle();

		expect(document.body.style.overflow).toBe('');
		expect(document.body.style.pointerEvents).toBe('');
	});
});
