import React, { useEffect, useRef, useState } from 'react';

import { ScrollView, StyleSheet, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import { StepButton } from './components/StepButton';
import { StepMark } from './components/StepMark';
import { NUMBERS_ROW_GAP, NUMBERS_ROW_PADDING, offsetCentringNumber } from './numbersRowLayout';
import type { StepperProgressProps } from './stepperModel';

const MARK_SIZE = 32;

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center' },
  item: {
    alignItems: 'center',
    borderRadius: MIN_TOUCH_TARGET_PX / 2,
    flexShrink: 0,
    height: MIN_TOUCH_TARGET_PX,
    justifyContent: 'center',
    width: MIN_TOUCH_TARGET_PX,
  },
  list: { flexDirection: 'row', gap: NUMBERS_ROW_GAP, padding: NUMBERS_ROW_PADDING },
  scroller: { flexGrow: 0 },
});

export type StepperNumbersProps<TKey extends string | number = string> = StepperProgressProps<TKey>;

export const StepperNumbers = <TKey extends string | number = string>({
  steps,
  current,
  onStep,
  stepHint,
  testID,
}: StepperNumbersProps<TKey>): React.ReactElement => {
  const scroller = useRef<ScrollView>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const currentIndex = steps.findIndex((step) => step.key === current);

  useEffect(() => {
    if (currentIndex < 0 || viewportWidth === 0) return;
    scroller.current?.scrollTo({ x: offsetCentringNumber(currentIndex, viewportWidth), y: 0, animated: false });
  }, [currentIndex, viewportWidth]);

  return (
    <ScrollView
      horizontal
      contentContainerStyle={styles.content}
      ref={scroller}
      showsHorizontalScrollIndicator={false}
      style={styles.scroller}
      testID={testID}
      onLayout={(event) => setViewportWidth(event.nativeEvent.layout.width)}
    >
      <View role="list" style={styles.list}>
        {steps.map((step) => (
          <View key={step.key} role="listitem">
            <StepButton
              hint={stepHint}
              selected={step.key === current}
              step={step}
              style={styles.item}
              testID={`${testID}-${step.key}`}
              onStep={onStep}
            >
              <StepMark filled={step.key === current} number={step.number} size={MARK_SIZE} state={step.state} />
            </StepButton>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};
