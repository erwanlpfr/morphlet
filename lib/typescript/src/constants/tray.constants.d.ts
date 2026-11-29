declare const TRAY_TRANSITIONS: readonly ["morph", "slide", "fade", "scale"];
declare const TRAY_DIRECTIONS: readonly ["forward", "backward"];
declare const TRAY_DEFAULTS: {
    readonly DURATION: 0.25;
    readonly TRANSITION: "morph";
    readonly CORNER_RADIUS: 32;
    readonly CORNER_SMOOTHING: 0.6;
    readonly HORIZONTAL_INSET: 16;
    readonly BOTTOM_OFFSET: 16;
    readonly TOP_INSET: 12;
    readonly MAX_WIDTH: 480;
    readonly BACKDROP_OPACITY: 0.3;
};
declare const FALLBACK_TOP_INSET = 50;
declare const NO_ORIGIN_TAG = -1;
export { TRAY_TRANSITIONS, TRAY_DIRECTIONS, TRAY_DEFAULTS, FALLBACK_TOP_INSET, NO_ORIGIN_TAG, };
//# sourceMappingURL=tray.constants.d.ts.map