export const SELECTION_TILE_CONTROL_TYPES = {
	RADIO_BUTTON: 'radioButton',
	CHECKBOX: 'checkbox',
} as const;

export type SelectionTileControlType =
	(typeof SELECTION_TILE_CONTROL_TYPES)[keyof typeof SELECTION_TILE_CONTROL_TYPES];
export const SELECTION_TILE_STATE = {
	DEFAULT: 'default',
	DISABLED: 'disabled',
	LOADING: 'loading',
} as const;

export type SelectionTileState = (typeof SELECTION_TILE_STATE)[keyof typeof SELECTION_TILE_STATE];
