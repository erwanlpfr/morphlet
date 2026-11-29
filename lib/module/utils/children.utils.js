"use strict";

import { Children, isValidElement } from 'react';
const viewElements = (children, viewType) => Children.toArray(children).filter(child => /*#__PURE__*/isValidElement(child) && child.type === viewType).map(child => child.props);
const firstViewName = (children, viewType) => viewElements(children, viewType)[0]?.name;
const fullScreenViewNames = (children, viewType) => viewElements(children, viewType).filter(view => view.fullScreen).map(view => view.name);
export { firstViewName, fullScreenViewNames };
//# sourceMappingURL=children.utils.js.map