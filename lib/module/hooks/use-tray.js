"use strict";

import { useTrayContext } from "./use-tray-context.js";
const useTray = () => {
  const {
    open,
    setOpen,
    close,
    view,
    setView,
    goBack,
    canGoBack,
    direction,
    fullScreen,
    setFullScreen
  } = useTrayContext('useTray');
  return {
    open,
    setOpen,
    close,
    view,
    setView,
    goBack,
    canGoBack,
    direction,
    fullScreen,
    setFullScreen
  };
};
export { useTray };
//# sourceMappingURL=use-tray.js.map