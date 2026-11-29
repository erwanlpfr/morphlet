"use strict";

const composePress = (theirs, ours) => event => {
  theirs?.(event);
  if (!event?.defaultPrevented) {
    ours(event);
  }
};
const assignRef = (ref, value) => {
  if (typeof ref === 'function') {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
};
const stopTouchPropagation = event => event.stopPropagation();
const stopResponderNegotiation = event => {
  event.stopPropagation();
  return false;
};
export { composePress, assignRef, stopTouchPropagation, stopResponderNegotiation };
//# sourceMappingURL=press.utils.js.map