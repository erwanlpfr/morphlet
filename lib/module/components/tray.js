"use strict";

import { COMPONENT_NAMES } from "../constants/index.js";
import { createCompoundComponent } from "../utils/index.js";
import { TrayBody } from "./tray-body.js";
import { TrayClose } from "./tray-close.js";
import { TrayContent } from "./tray-content.js";
import { TrayDescription } from "./tray-description.js";
import { TrayFooter } from "./tray-footer.js";
import { TrayHeader } from "./tray-header.js";
import { TrayMorph } from "./tray-morph.js";
import { TrayRoot } from "./tray-root.js";
import { TrayTitle } from "./tray-title.js";
import { TrayTrigger } from "./tray-trigger.js";
import { TrayView } from "./tray-view.js";
const Tray = createCompoundComponent(COMPONENT_NAMES.ROOT, TrayRoot, {
  Root: TrayRoot,
  Trigger: TrayTrigger,
  Content: TrayContent,
  Header: TrayHeader,
  Body: TrayBody,
  View: TrayView,
  Footer: TrayFooter,
  Close: TrayClose,
  Title: TrayTitle,
  Description: TrayDescription,
  Morph: TrayMorph
});
export { Tray };
//# sourceMappingURL=tray.js.map