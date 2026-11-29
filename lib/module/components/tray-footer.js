"use strict";

import * as React from 'react';
import { View } from 'react-native';
import { COMPONENT_NAMES } from "../constants/index.js";
import { sectionStyles } from "./shared/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
const TrayFooter = ({
  style,
  ...rest
}) => /*#__PURE__*/_jsx(View, {
  style: [sectionStyles.section, style],
  ...rest
});
TrayFooter.displayName = COMPONENT_NAMES.FOOTER;
export { TrayFooter };
//# sourceMappingURL=tray-footer.js.map