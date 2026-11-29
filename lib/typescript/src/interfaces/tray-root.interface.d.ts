import type { ReactNode } from 'react';
import type { TTrayAnimationPreset, TTrayTransition } from '../types/index.js';
import type { ITrayAnimation } from './tray-animation.interface.js';
interface ITrayRootProps {
    children?: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    view?: string;
    defaultView?: string;
    onViewChange?: (view: string) => void;
    resetOnClose?: boolean;
    transition?: TTrayTransition;
    duration?: number;
    animation?: TTrayAnimationPreset | ITrayAnimation;
}
export type { ITrayRootProps };
//# sourceMappingURL=tray-root.interface.d.ts.map