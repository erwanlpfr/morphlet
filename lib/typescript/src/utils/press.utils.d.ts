import type { Ref } from 'react';
import type { GestureResponderEvent } from 'react-native';
import type { TPressHandler } from '../types/index.js';
declare const composePress: (theirs: TPressHandler, ours: (event: GestureResponderEvent) => void) => (event: GestureResponderEvent) => void;
declare const assignRef: <T>(ref: Ref<T> | undefined, value: T) => void;
declare const stopTouchPropagation: <T extends GestureResponderEvent>(event: T) => void;
declare const stopResponderNegotiation: <T extends GestureResponderEvent>(event: T) => boolean;
export { composePress, assignRef, stopTouchPropagation, stopResponderNegotiation, };
//# sourceMappingURL=press.utils.d.ts.map