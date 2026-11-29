import type { TTrayAnimationPreset, TTraySpringTable } from '../types/index.js';
declare const TRAY_ANIMATION_PRESETS: readonly ["default", "smooth", "snappy", "bouncy"];
declare const TRAY_ANIMATION_KINDS: readonly ["present", "dismiss", "morph", "layout", "content", "drag"];
declare const CONTENT_DAMPING_FRACTION = 0.7;
declare const ANIMATION_PRESET_TABLES: Record<Exclude<TTrayAnimationPreset, 'default'>, TTraySpringTable>;
export { TRAY_ANIMATION_PRESETS, TRAY_ANIMATION_KINDS, CONTENT_DAMPING_FRACTION, ANIMATION_PRESET_TABLES, };
//# sourceMappingURL=animation.constants.d.ts.map