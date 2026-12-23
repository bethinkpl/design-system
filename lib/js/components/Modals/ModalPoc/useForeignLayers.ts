import { onBeforeMount, onBeforeUnmount, onMounted } from 'vue';

/**
 * Layers that sit over the modal but are neither inside it nor managed by Reka. Anything we render
 * ourselves opts in with the attribute; CKEditor builds its wrapper on its own, so it is listed
 * here, and so is PopOverLegacy (vue-popper, not Reka).
 * Keep in sync with `$modal-foreign-layers` in ModalPoc.vue.
 */
export const FOREIGN_LAYERS_SELECTOR =
	'[data-ds-modal-foreign-layer], .ck-body-wrapper, .ds-popOverLegacy';

/** Foreign layers that close on Escape themselves, so the same key press must not close the modal. */
const ESCAPABLE_FOREIGN_LAYERS_SELECTOR = '[data-ds-modal-foreign-layer="escapable"]';

const isInForeignLayer = (target: EventTarget | null) =>
	target instanceof Element && target.closest(FOREIGN_LAYERS_SELECTOR) !== null;

/**
 * Lets a Reka dialog coexist with foreign layers: focus may move to them, and the dialog can tell
 * whether a pointer or key press belongs to them.
 */
export function useForeignLayers() {
	let hadEscapableLayer = false;

	// Reka's focus trap listens on `document` and can't be given exceptions, so these events are
	// stopped one step earlier. Listeners on the layers' own elements still get them.
	const keepFromFocusTrap = (event: FocusEvent) => {
		const isEnteringForeignLayer =
			event.type === 'focusin'
				? isInForeignLayer(event.target)
				: isInForeignLayer(event.relatedTarget);

		if (isEnteringForeignLayer) {
			event.stopPropagation();
		}
	};

	// Read before anyone handles the key: by the time Reka does, the layer may already be gone.
	const rememberEscapableLayer = (event: KeyboardEvent) => {
		if (event.key !== 'Escape') {
			return;
		}

		hadEscapableLayer = document.querySelector(ESCAPABLE_FOREIGN_LAYERS_SELECTOR) !== null;
	};

	// While mounting, Reka hides everything outside the dialog from assistive technologies. It does so
	// once, so layers added later are not affected. Layers that were already hidden stay hidden.
	let layersHiddenBefore: Array<Element> = [];

	const exposeForeignLayers = () => {
		document.querySelectorAll(FOREIGN_LAYERS_SELECTOR).forEach((layer) => {
			if (!layersHiddenBefore.includes(layer)) {
				layer.removeAttribute('aria-hidden');
			}
		});
	};

	onBeforeMount(() => {
		layersHiddenBefore = [...document.querySelectorAll(FOREIGN_LAYERS_SELECTOR)].filter(
			(layer) => layer.getAttribute('aria-hidden') === 'true',
		);
	});

	onMounted(() => {
		document.body.addEventListener('focusin', keepFromFocusTrap);
		document.body.addEventListener('focusout', keepFromFocusTrap);
		window.addEventListener('keydown', rememberEscapableLayer, true);

		exposeForeignLayers();
	});

	onBeforeUnmount(() => {
		document.body.removeEventListener('focusin', keepFromFocusTrap);
		document.body.removeEventListener('focusout', keepFromFocusTrap);
		window.removeEventListener('keydown', rememberEscapableLayer, true);
	});

	return { isInForeignLayer, hadForeignLayerOnKeydown: () => hadEscapableLayer };
}
