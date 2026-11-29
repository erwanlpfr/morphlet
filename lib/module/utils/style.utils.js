"use strict";

const paddingOf = (style, edge) => {
  const value = style[`padding${edge}`] ?? style.paddingVertical ?? style.padding ?? 0;
  return typeof value === 'number' ? value : 0;
};
export { paddingOf };
//# sourceMappingURL=style.utils.js.map