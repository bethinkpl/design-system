import { Meta, StoryObj } from '@storybook/vue3';
import { onBeforeUnmount, onMounted, ref } from 'vue';

import DsModal from '../Modal';
import ModalPoc from './ModalPoc.vue';
import Dropdown from '../../Dropdown';
import InputField from '../../Form/InputField';
import SelectField from '../../Form/SelectField';
import SelectList from '../../SelectList/SelectList.vue';
import SelectListItem from '../../SelectList/SelectListItem/SelectListItem.vue';

/** Stands in for wnl-platform's ImageViewerGallery: teleported to body, closes itself on Escape. */
const Gallery = {
	props: { isMarked: Boolean },
	emits: ['close'],
	setup(_: unknown, { emit }: { emit: (event: 'close') => void }) {
		const onKeydown = (event: KeyboardEvent) => event.key === 'Escape' && emit('close');

		onMounted(() => document.addEventListener('keydown', onKeydown, true));
		onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown, true));
	},
	template: `<teleport to="body">
		<div id="gallery" :data-ds-modal-foreign-layer="isMarked ? 'escapable' : undefined"
			style="position: fixed; inset: 0; z-index: 16777270; background: #000c; color: #fff">
			<button id="gallery-close" aria-label="Close gallery" style="width: 40px; height: 40px" @click="$emit('close')" />
		</div>
	</teleport>`,
};

const meta: Meta<typeof ModalPoc> = {
	title: 'Components/Modals/ModalPoc',
	component: ModalPoc,
};
export default meta;

/** The cases from wnl-platform in which something is rendered over an open modal. */
export const PlatformCases: StoryObj = {
	args: { isReka: true, isMarked: true },
	argTypes: {
		isReka: { description: 'Off: the current DsModal, for comparison' },
		isMarked: { description: 'Mark the gallery and the toast as foreign layers' },
	},
	render: (args) => ({
		components: { Dropdown, Gallery, InputField, SelectField, SelectList, SelectListItem },
		setup() {
			const isOpen = ref(false);
			const isNestedOpen = ref(false);
			const isGalleryOpen = ref(false);
			const isToastVisible = ref(false);
			const pageClicks = ref(0);
			const toastClicks = ref(0);
			const text = ref('Zaznacz ten tekst i puść przycisk poza modalem');
			const selected = ref();
			const options = [
				{ value: 'a', label: 'Opcja A' },
				{ value: 'b', label: 'Opcja B' },
			];

			return {
				args,
				DsModal,
				ModalPoc,
				isOpen,
				isNestedOpen,
				isGalleryOpen,
				isToastVisible,
				pageClicks,
				toastClicks,
				text,
				selected,
				options,
			};
		},
		template: `<div style="height: 200vh">
			<button id="open" @click="isOpen = true">Open modal</button>
			<button id="page-button" @click="pageClicks++">Page clicks: {{ pageClicks }}</button>

			<component :is="args.isReka ? ModalPoc : DsModal" v-if="isOpen" id="modal"
				header-title="Przypadki z platformy" footer-primary-button-text="Zapisz"
				footer-secondary-button-text="Anuluj" footer-tertiary-button-text="Pomoc"
				@close-modal="isOpen = false">
				<input-field id="text" v-model="text" label="Tekst" />
				<select-field v-model="selected" label="Select" :options="options" />
				<dropdown has-same-width>
					<template #reference><button id="dropdown">Dropdown</button></template>
					<template #default="{ close }">
						<select-list><select-list-item label="Pozycja" @click="close" /></select-list>
					</template>
				</dropdown>
				<div id="editor" />
				<button id="open-gallery" @click="isGalleryOpen = true">Gallery</button>
				<button id="open-toast" @click="isToastVisible = true">Toast</button>
				<button id="open-nested" @click="isNestedOpen = true">Nested modal</button>

				<gallery v-if="isGalleryOpen" :is-marked="args.isMarked" @close="isGalleryOpen = false" />
				<component :is="args.isReka ? ModalPoc : DsModal" v-if="isNestedOpen" id="nested"
					size="small" header-title="Modal w modalu" @close-modal="isNestedOpen = false">
					<input id="nested-input" />
				</component>
			</component>

			<teleport to="body">
				<div v-if="isToastVisible" id="toast" :data-ds-modal-foreign-layer="args.isMarked ? '' : undefined"
					style="position: fixed; bottom: 8px; left: 8px; z-index: 16777271; background: #fff; padding: 16px">
					<button id="toast-button" @click="toastClicks++">Toast clicks: {{ toastClicks }}</button>
				</div>
			</teleport>
		</div>`,
	}),
};
