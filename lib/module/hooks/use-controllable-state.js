"use strict";

import { useCallback, useRef, useState } from 'react';
const useControllableState = (prop, defaultProp, onChange) => {
  const [uncontrolled, setUncontrolled] = useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : uncontrolled;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const valueRef = useRef(value);
  valueRef.current = value;
  const setValue = useCallback(next => {
    if (Object.is(next, valueRef.current)) {
      return;
    }
    if (!isControlled) {
      setUncontrolled(next);
    }
    onChangeRef.current?.(next);
  }, [isControlled]);
  return [value, setValue];
};
export { useControllableState };
//# sourceMappingURL=use-controllable-state.js.map