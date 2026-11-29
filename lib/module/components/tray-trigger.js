"use strict";

import { useRef } from 'react';
import { COMPONENT_NAMES, NO_ORIGIN_TAG } from "../constants/index.js";
import { useTrayContext } from "../hooks/index.js";
import { resolveOriginTag } from "../utils/index.js";
import { renderTrayPressable } from "./shared/index.js";
const TrayTrigger = ({
  morph = false,
  ...props
}) => {
  const {
    open,
    setOpen,
    setOriginTag
  } = useTrayContext(COMPONENT_NAMES.TRIGGER);
  const hostRef = useRef(null);
  return renderTrayPressable({
    accessibilityState: {
      expanded: open
    },
    ...props
  }, () => {
    if (!open) {
      const tag = morph && hostRef.current ? resolveOriginTag(hostRef.current) : null;
      setOriginTag(tag ?? NO_ORIGIN_TAG);
    }
    setOpen(!open);
  }, hostRef);
};
TrayTrigger.displayName = COMPONENT_NAMES.TRIGGER;
export { TrayTrigger };
//# sourceMappingURL=tray-trigger.js.map