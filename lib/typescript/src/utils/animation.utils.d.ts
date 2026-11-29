import type { IPhysicalSpring, IResolvedTrayAnimation, ITrayAnimation } from '../interfaces/index.js';
import type { TSpringResponse, TTrayAnimationPreset, TTraySpring } from '../types/index.js';
declare const springFromResponse: (response: number, dampingFraction: number) => IPhysicalSpring;
declare const resolveSpring: (spring: TTraySpring | undefined, fallback: TSpringResponse) => IPhysicalSpring;
declare const resolveAnimation: (animation: TTrayAnimationPreset | ITrayAnimation | undefined, duration: number) => IResolvedTrayAnimation;
declare const resolveContentSpring: (spring: TTraySpring | undefined, duration: number | undefined, rootSprings: IResolvedTrayAnimation | undefined, rootDuration: number) => IPhysicalSpring;
export { springFromResponse, resolveSpring, resolveAnimation, resolveContentSpring, };
//# sourceMappingURL=animation.utils.d.ts.map