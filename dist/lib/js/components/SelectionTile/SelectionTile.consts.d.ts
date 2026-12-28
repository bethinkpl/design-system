export declare const SELECTION_TILE_CONTROL_TYPES: {
    readonly RADIO_BUTTON: "radioButton";
    readonly CHECKBOX: "checkbox";
};
export type SelectionTileControlType = (typeof SELECTION_TILE_CONTROL_TYPES)[keyof typeof SELECTION_TILE_CONTROL_TYPES];
export declare const SELECTION_TILE_STATE: {
    readonly DEFAULT: "default";
    readonly DISABLED: "disabled";
    readonly LOADING: "loading";
};
export type SelectionTileState = (typeof SELECTION_TILE_STATE)[keyof typeof SELECTION_TILE_STATE];
