"use strict";

const createCompoundComponent = (name, component, compound = {}) => {
  component.displayName = name;
  return Object.assign(component, compound);
};
export { createCompoundComponent };
//# sourceMappingURL=component.utils.js.map