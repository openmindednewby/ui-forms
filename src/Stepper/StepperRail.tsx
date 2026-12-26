import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useUi } from '@dloizides/ui-feedback';

import { StepButton } from './components/StepButton';
import { StepMark } from './components/StepMark';
import type { StepperProgressProps } from './stepperModel';

const MARK_SIZE = 24;
const ITEM_GAP = 10;
const ITEM_PADDING_VERTICAL = 4;
const ITEM_RADIUS = 8;
const BAR_WIDTH = 3;
const LABEL_FONT_SIZE = 14;
const LABEL_LINE_HEIGHT = 18;

const styles = StyleSheet.create({
  item: {
    alignItems: 'center',
    borderBottomRightRadius: ITEM_RADIUS,
    borderLeftColor: 'transparent',
    borderLeftWidth: BAR_WIDTH,
    borderTopRightRadius: ITEM_RADIUS,
    flexDirection: 'row',
    gap: ITEM_GAP,
    minHeight: MIN_TOUCH_TARGET_PX,
    paddingHorizontal: ITEM_GAP,
    paddingVertical: ITEM_PADDING_VERTICAL,
  },
  label: {
    flexGrow: 1,
    flexShrink: 1,
    fontSize: LABEL_FONT_SIZE,
    fontWeight: '600',
    lineHeight: LABEL_LINE_HEIGHT,
    minWidth: 0,
    textAlign: 'left',
  },
});

export type StepperRailProps<TKey extends string | number = string> = StepperProgressProps<TKey>;

export const StepperRail = <TKey extends string | number = string>({
  steps,
  current,
  onStep,
  stepHint,
  testID,
}: StepperRailProps<TKey>): React.ReactElement => {
  const { theme } = useUi();
  const currentItem = { backgroundColor: theme.colors.surface, borderLeftColor: theme.palette.primary['500'] };
  return (
    <View role="list" testID={testID}>
      {steps.map((step) => {
        const selected = step.key === current;
        return (
          <View key={step.key} role="listitem">
            <StepButton
              hint={stepHint}
              selected={selected}
              step={step}
              style={[styles.item, selected ? currentItem : undefined]}
              testID={`${testID}-${step.key}`}
              onStep={onStep}
            >
              <StepMark number={step.number} size={MARK_SIZE} state={step.state} />
              <Text style={[styles.label, { color: selected ? theme.colors.text : theme.colors.textSecondary }]}>
                {step.label}
              </Text>
            </StepButton>
          </View>
        );
      })}
    </View>
  );
};
