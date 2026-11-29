"use strict";

import * as React from 'react';
import { View } from 'react-native';
import { COMPONENT_NAMES } from "../constants/index.js";
import { sectionStyles } from "./shared/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
const TrayHeader = ({
  style,
  ...rest
}) => /*#__PURE__*/_jsx(View, {
  style: [sectionStyles.section, style],
  ...rest
});
TrayHeader.displayName = COMPONENT_NAMES.HEADER;
export { TrayHeader };
//# sourceMappingURL=tray-header.js.map