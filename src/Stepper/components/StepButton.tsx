import React from 'react';

import { Pressable } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { useFocusRing } from '@dloizides/ui-buttons';

import type { StepperProgressStep } from '../stepperModel';

export interface StepButtonProps<TKey extends string | number> {
  step: StepperProgressStep<TKey>;
  selected: boolean;
  hint: string;
  onStep: (key: TKey) => void;
  style: StyleProp<ViewStyle>;
  testID: string;
  children: React.ReactNode;
}

export const StepButton = <TKey extends string | number>({
  step,
  selected,
  hint,
  onStep,
  style,
  testID,
  children,
}: StepButtonProps<TKey>): React.ReactElement => {
  const ring = useFocusRing();
  const disabled = step.state === 'disabled';
  const webCurrent = selected ? { 'aria-current': 'step' } : undefined;
  return (
    <Pressable
      accessibilityHint={hint}
      accessibilityLabel={`${step.number}. ${step.label}, ${step.stateLabel}`}
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      style={[style, ring.ringStyle]}
      testID={testID}
      onBlur={ring.onBlur}
      onFocus={ring.onFocus}
      onPress={() => onStep(step.key)}
      {...webCurrent}
    >
      {children}
    </Pressable>
  );
};
