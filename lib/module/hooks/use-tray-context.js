"use strict";

import { useContext } from 'react';
import { TrayContext } from "../context/index.js";
const useTrayContext = component => {
  const context = useContext(TrayContext);
  if (!context) {
    throw new Error(`<${component}> must be used within <Tray.Root>.`);
  }
  return context;
};
export { useTrayContext };
//# sourceMappingURL=use-tray-context.js.map