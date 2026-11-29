import type { ComponentType } from 'react';
declare const createCompoundComponent: <T extends ComponentType<any>, TCompound extends Record<string, unknown> = {}>(name: string, component: T, compound?: TCompound) => T & TCompound;
export { createCompoundComponent };
//# sourceMappingURL=component.utils.d.ts.map