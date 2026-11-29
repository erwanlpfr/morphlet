"use strict";

import * as React from 'react';
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { COMPONENT_NAMES, TRAY_DEFAULTS } from "../constants/index.js";
import { TrayContext } from "../context/index.js";
import { resolveContentSpring } from "../utils/index.js";
import { MorphletSwitchView } from "../views/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
const TrayMorph = ({
  value,
  transition,
  duration,
  spring,
  style,
  children,
  ...rest
}) => {
  const context = useContext(TrayContext);
  const rootDuration = context?.duration ?? TRAY_DEFAULTS.DURATION;
  return /*#__PURE__*/_jsx(MorphletSwitchView, {
    transition: transition ?? context?.transition ?? TRAY_DEFAULTS.TRANSITION,
    direction: context?.direction ?? 'forward',
    duration: duration ?? rootDuration,
    spring: resolveContentSpring(spring, duration, context?.springs, rootDuration),
    style: [styles.shrink, style],
    ...rest,
    children: /*#__PURE__*/_jsx(View, {
      collapsable: false,
      style: styles.shrink,
      children: children
    }, String(value))
  });
};
const styles = StyleSheet.create({
  shrink: {
    flexShrink: 1
  }
});
TrayMorph.displayName = COMPONENT_NAMES.MORPH;
export { TrayMorph };
//# sourceMappingURL=tray-morph.js.map