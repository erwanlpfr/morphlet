import type { CodegenTypes, ViewProps } from 'react-native';
type TNativeSpring = Readonly<{
    mass?: CodegenTypes.WithDefault<CodegenTypes.Double, 0>;
    stiffness?: CodegenTypes.WithDefault<CodegenTypes.Double, 0>;
    damping?: CodegenTypes.WithDefault<CodegenTypes.Double, 0>;
}>;
interface INativeSwitchViewProps extends ViewProps {
    transition?: CodegenTypes.WithDefault<'morph' | 'slide' | 'fade' | 'scale', 'morph'>;
    direction?: CodegenTypes.WithDefault<'forward' | 'backward', 'forward'>;
    duration?: CodegenTypes.WithDefault<CodegenTypes.Double, 0.25>;
    spring?: TNativeSpring;
}
export type { INativeSwitchViewProps };
declare const _default: import("react-native/types_generated/Libraries/Utilities/codegenNativeComponent").NativeComponentType<INativeSwitchViewProps>;
export default _default;
//# sourceMappingURL=MorphletSwitchViewNativeComponent.d.ts.map