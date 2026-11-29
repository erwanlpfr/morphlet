import { TrayBody } from './tray-body.js';
import { TrayClose } from './tray-close.js';
import { TrayContent } from './tray-content.js';
import { TrayDescription } from './tray-description.js';
import { TrayFooter } from './tray-footer.js';
import { TrayHeader } from './tray-header.js';
import { TrayMorph } from './tray-morph.js';
import { TrayRoot } from './tray-root.js';
import { TrayTitle } from './tray-title.js';
import { TrayTrigger } from './tray-trigger.js';
import { TrayView } from './tray-view.js';
type TTrayCompound = {
    readonly Root: typeof TrayRoot;
    readonly Trigger: typeof TrayTrigger;
    readonly Content: typeof TrayContent;
    readonly Header: typeof TrayHeader;
    readonly Body: typeof TrayBody;
    readonly View: typeof TrayView;
    readonly Footer: typeof TrayFooter;
    readonly Close: typeof TrayClose;
    readonly Title: typeof TrayTitle;
    readonly Description: typeof TrayDescription;
    readonly Morph: typeof TrayMorph;
};
type TTray = typeof TrayRoot & TTrayCompound;
declare const Tray: TTray;
export { Tray };
export type { TTrayCompound, TTray };
//# sourceMappingURL=tray.d.ts.map