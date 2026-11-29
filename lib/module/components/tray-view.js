"use strict";

import * as React from 'react';
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { COMPONENT_NAMES } from "../constants/index.js";
import { TrayBodyContext } from "../context/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
const TrayView = ({
  name,
  style,
  fullScreen: _fullScreen,
  ...rest
}) => {
  const activeView = useContext(TrayBodyContext);
  if (__DEV__ && activeView === null) {
    console.warn(`<${COMPONENT_NAMES.VIEW} name="${name}"> must be used within <${COMPONENT_NAMES.BODY}>.`);
  }
  if (name !== activeView) {
    return null;
  }
  return /*#__PURE__*/_jsx(View, {
    collapsable: false,
    style: [styles.view, style],
    ...rest
  });
};
const styles = StyleSheet.create({
  view: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0
  }
});
TrayView.displayName = COMPONENT_NAMES.VIEW;
export { TrayView };
//# sourceMappingURL=tray-view.js.map