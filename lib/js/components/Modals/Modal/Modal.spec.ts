import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import Modal from './Modal.vue';
import Button, { BUTTON_RADIUSES } from '../../Buttons/Button';
import { MODAL_FOOTER_LAYOUTS } from './Modal.consts';

describe('Modal', () => {
	it('renders with right actions slot', () => {
		const wrapper = mount(Modal, {
			slots: {
				rightActions: () => h('button', { id: 'test-right-action' }, 'Test button'),
			},
			global: {
				stubs: {
					teleport: true,
				},
			},
		});

		expect(wrapper.find('#test-right-action').exists()).toBe(true);
	});

	it('renders the footer buttons with the rounded radius', () => {
		const wrapper = mount(Modal, {
			props: {
				footerPrimaryButtonText: 'Primary',
				footerSecondaryButtonText: 'Secondary',
				footerTertiaryButtonText: 'Tertiary',
			},
			global: {
				stubs: {
					teleport: true,
				},
			},
		});

		const buttons = wrapper.find('.ds-modal__footer').findAllComponents(Button);

		expect(buttons).toHaveLength(3);
		buttons.forEach((button) => {
			expect(button.props('radius')).toBe(BUTTON_RADIUSES.ROUNDED);
		});
	});

	it.each([
		{ footerLayout: undefined, isHorizontal: true },
		{ footerLayout: MODAL_FOOTER_LAYOUTS.HORIZONTAL, isHorizontal: true },
		{ footerLayout: MODAL_FOOTER_LAYOUTS.VERTICAL, isHorizontal: false },
	])(
		'applies horizontal footer class: $isHorizontal for footerLayout: $footerLayout',
		({ footerLayout, isHorizontal }) => {
			const wrapper = mount(Modal, {
				props: {
					footerPrimaryButtonText: 'Primary',
					footerSecondaryButtonText: 'Secondary',
					footerLayout,
				},
				global: {
					stubs: {
						teleport: true,
					},
				},
			});

			expect(wrapper.find('.ds-modal__footer').classes('-ds-horizontal')).toBe(isHorizontal);
		},
	);

	describe('closing by overlay click', () => {
		const setup = () =>
			mount(Modal, {
				slots: {
					default: () => h('input', { id: 'test-input' }),
				},
				global: {
					stubs: {
						teleport: true,
					},
				},
			});

		it('emits close-modal when the press starts on the overlay', async () => {
			const wrapper = setup();
			const overlay = wrapper.find('.ds-modal');

			await overlay.trigger('pointerdown');
			await overlay.trigger('click');

			expect(wrapper.emitted('close-modal')).toHaveLength(1);
		});

		it('does not emit close-modal when the press starts inside and ends on the overlay', async () => {
			const wrapper = setup();
			const overlay = wrapper.find('.ds-modal');

			await wrapper.find('#test-input').trigger('pointerdown');
			await overlay.trigger('pointerup');
			await overlay.trigger('click');

			expect(wrapper.emitted('close-modal')).toBeUndefined();

			await overlay.trigger('pointerdown');
			await overlay.trigger('click');

			expect(wrapper.emitted('close-modal')).toHaveLength(1);
		});
	});
});
