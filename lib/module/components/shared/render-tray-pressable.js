"use strict";

import { Children, cloneElement } from 'react';
import { Pressable } from 'react-native';
import { assignRef, composePress } from "../../utils/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
const renderTrayPressable = ({
  asChild,
  children,
  onPress,
  ...rest
}, action, hostRef) => {
  const handlePress = composePress(onPress, action);
  if (asChild) {
    const child = Children.only(children);
    const childRef = child.props.ref;
    return /*#__PURE__*/cloneElement(child, {
      ...rest,
      onPress: composePress(child.props.onPress, handlePress),
      ...(hostRef && {
        ref: instance => {
          hostRef.current = instance;
          assignRef(childRef, instance);
        }
      })
    });
  }
  return /*#__PURE__*/_jsx(Pressable, {
    accessibilityRole: "button",
    onPress: handlePress,
    collapsable: false,
    ...rest,
    ref: hostRef && (instance => {
      hostRef.current = instance;
    }),
    children: children
  });
};
export { renderTrayPressable };
//# sourceMappingURL=render-tray-pressable.js.map