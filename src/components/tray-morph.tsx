import * as React from 'react';
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';

import { COMPONENT_NAMES, TRAY_DEFAULTS } from '../constants';
import { TrayContext } from '../context';
import type { ITrayMorphProps } from '../interfaces';
import { resolveContentSpring } from '../utils';
import { MorphletSwitchView } from '../views';

const TrayMorph: React.FC<ITrayMorphProps> = ({
  value,
  transition,
  duration,
  spring,
  style,
  children,
  ...rest
}: ITrayMorphProps): React.JSX.Element => {
  const context = useContext(TrayContext);
  const rootDuration = context?.duration ?? TRAY_DEFAULTS.DURATION;

  return (
    <MorphletSwitchView
      transition={transition ?? context?.transition ?? TRAY_DEFAULTS.TRANSITION}
      direction={context?.direction ?? 'forward'}
      duration={duration ?? rootDuration}
      spring={resolveContentSpring(
        spring,
        duration,
        context?.springs,
        rootDuration
      )}
      style={[styles.shrink, style]}
      {...rest}
    >
      <View key={String(value)} collapsable={false} style={styles.shrink}>
        {children}
      </View>
    </MorphletSwitchView>
  );
};

const styles = StyleSheet.create({
  shrink: {
    flexShrink: 1,
  },
});

TrayMorph.displayName = COMPONENT_NAMES.MORPH;

export { TrayMorph };
