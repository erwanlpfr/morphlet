"use strict";

import { COMPONENT_NAMES } from "../constants/index.js";
import { useTrayContext } from "../hooks/index.js";
import { renderTrayPressable } from "./shared/index.js";
const TrayClose = props => {
  const {
    close
  } = useTrayContext(COMPONENT_NAMES.CLOSE);
  return renderTrayPressable(props, close);
};
TrayClose.displayName = COMPONENT_NAMES.CLOSE;
export { TrayClose };
//# sourceMappingURL=tray-close.js.map