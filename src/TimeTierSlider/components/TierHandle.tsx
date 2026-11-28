import React, { useMemo } from 'react';

import { PanResponder, StyleSheet, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useFocusRing } from '@dloizides/ui-buttons';

const KNOB_SIZE = 22;
const KNOB_BORDER = 4;
const HALF = 2;

const styles = StyleSheet.create({
  hitBox: {
    alignItems: 'center',
    height: MIN_TOUCH_TARGET_PX,
    justifyContent: 'center',
    marginLeft: -MIN_TOUCH_TARGET_PX / HALF,
    position: 'absolute',
    top: 0,
    width: MIN_TOUCH_TARGET_PX,
  },
  knob: {
    borderRadius: KNOB_SIZE / HALF,
    borderWidth: KNOB_BORDER,
    height: KNOB_SIZE,
    width: KNOB_SIZE,
  },
});

interface WebKeyProps {
  onKeyDown: (event: { key?: string; preventDefault?: () => void }) => void;
}

const STEP_KEYS: Record<string, number | undefined> = { ArrowDown: -1, ArrowLeft: -1, ArrowRight: 1, ArrowUp: 1 };

export interface TierHandleActions {
  onDragStart: () => void;
  onDrag: (dx: number) => void;
  onDragEnd: () => void;
  onStep: (direction: number) => void;
}

export interface TierHandleProps {
  left: number;
  label: string;
  valueText: string;
  hint: string;
  ringColor: string;
  fillColor: string;
  disabled: boolean;
  actions: TierHandleActions;
  testID: string;
}

/** One draggable, keyboard-steppable handle with a 44 px hit box. */
export const TierHandle = ({
  left,
  label,
  valueText,
  hint,
  ringColor,
  fillColor,
  disabled,
  actions,
  testID,
}: TierHandleProps): React.ReactElement => {
  const ring = useFocusRing();
  const responder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: () => !disabled,
        onPanResponderGrant: () => actions.onDragStart(),
        onPanResponderMove: (_event, gesture) => actions.onDrag(gesture.dx),
        onPanResponderRelease: () => actions.onDragEnd(),
        onPanResponderTerminate: () => actions.onDragEnd(),
        onStartShouldSetPanResponder: () => !disabled,
      }),
    [disabled, actions]
  );
  const webKeyProps: WebKeyProps = {
    onKeyDown: (event) => {
      const direction = STEP_KEYS[event.key ?? ''];
      if (direction === undefined || disabled) return;
      event.preventDefault?.();
      actions.onStep(direction);
    },
  };
  return (
    <View
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole="adjustable"
      accessibilityState={{ disabled }}
      accessibilityValue={{ text: valueText }}
      focusable={!disabled}
      style={[styles.hitBox, { left }, ring.ringStyle]}
      testID={testID}
      onAccessibilityAction={(event) => actions.onStep(event.nativeEvent.actionName === 'increment' ? 1 : -1)}
      onBlur={ring.onBlur}
      onFocus={ring.onFocus}
      {...responder.panHandlers}
      {...webKeyProps}
    >
      <View style={[styles.knob, { backgroundColor: fillColor, borderColor: ringColor }]} />
    </View>
  );
};
