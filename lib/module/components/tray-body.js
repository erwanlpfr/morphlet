"use strict";

import * as React from 'react';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { COMPONENT_NAMES } from "../constants/index.js";
import { TrayBodyContext } from "../context/index.js";
import { useTrayContext } from "../hooks/index.js";
import { firstViewName, fullScreenViewNames, resolveContentSpring } from "../utils/index.js";
import { MorphletSwitchView } from "../views/index.js";
import { TrayView } from "./tray-view.js";
import { jsx as _jsx } from "react/jsx-runtime";
const TrayBody = ({
  transition,
  duration,
  spring,
  style,
  children,
  ...rest
}) => {
  const context = useTrayContext(COMPONENT_NAMES.BODY);
  const {
    registerDefaultView,
    registerFullScreenViews
  } = context;
  const fallbackView = firstViewName(children, TrayView);
  useEffect(() => {
    if (fallbackView !== undefined) {
      registerDefaultView(fallbackView);
    }
  }, [fallbackView, registerDefaultView]);
  const fullScreenKey = fullScreenViewNames(children, TrayView).join('\n');
  useEffect(() => {
    registerFullScreenViews(fullScreenKey ? fullScreenKey.split('\n') : []);
  }, [fullScreenKey, registerFullScreenViews]);
  const activeView = context.view ?? fallbackView;
  return /*#__PURE__*/_jsx(TrayBodyContext.Provider, {
    value: activeView,
    children: /*#__PURE__*/_jsx(MorphletSwitchView, {
      transition: transition ?? context.transition,
      direction: context.direction,
      duration: duration ?? context.duration,
      spring: resolveContentSpring(spring, duration, context.springs, context.duration),
      style: [styles.body, style],
      ...rest,
      children: children
    })
  });
};
const styles = StyleSheet.create({
  body: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0
  }
});
TrayBody.displayName = COMPONENT_NAMES.BODY;
export { TrayBody };
//# sourceMappingURL=tray-body.js.map