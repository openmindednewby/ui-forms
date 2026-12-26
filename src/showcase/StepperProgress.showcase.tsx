import React, { useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { StepperNumbers } from '../Stepper/StepperNumbers';
import { StepperRail } from '../Stepper/StepperRail';
import type { StepperProgressState, StepperProgressStep } from '../Stepper/stepperModel';

const GAP = 24;
const RAIL_WIDTH = 268;
const STATES: readonly StepperProgressState[] = ['done', 'done', 'skipped', 'todo', 'late', 'todo', 'todo', 'todo', 'todo', 'disabled'];
const FIRST_CURRENT = 'step4';

const steps: readonly StepperProgressStep[] = STATES.map((state, index) => ({
  key: `step${index + 1}`,
  label: `showcase.stepper.step${index + 1}`,
  number: index + 1,
  state,
  stateLabel: `showcase.stepper.${state}`,
}));

const styles = StyleSheet.create({
  rail: { maxWidth: RAIL_WIDTH },
  stack: { gap: GAP },
});

export interface StepperProgressShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: StepperNumbers above StepperRail, sharing one current step, with every state. */
export const StepperProgressShowcase = ({ theme }: StepperProgressShowcaseProps): React.ReactElement => {
  const [current, setCurrent] = useState(FIRST_CURRENT);
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={styles.stack} testID="showcase-stepper-progress">
        <StepperNumbers current={current} stepHint="showcase.stepper.hint" steps={steps} testID="stepper-numbers" onStep={setCurrent} />
        <View style={styles.rail}>
          <StepperRail current={current} stepHint="showcase.stepper.hint" steps={steps} testID="stepper-rail" onStep={setCurrent} />
        </View>
      </View>
    </UiProvider>
  );
};
