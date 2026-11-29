import type { TTrayTransition } from '../types/index.js';
import type { IResolvedTrayAnimation } from './tray-animation.interface.js';
import type { ITrayState } from './tray-state.interface.js';
interface ITrayContext extends ITrayState {
    transition: TTrayTransition;
    duration: number;
    springs: IResolvedTrayAnimation;
    registerDefaultView: (view: string) => void;
    registerFullScreenViews: (names: string[]) => void;
    onDidClose: () => void;
    originTag: number;
    setOriginTag: (tag: number) => void;
}
export type { ITrayContext };
//# sourceMappingURL=tray-context.interface.d.ts.map