import React, { useMemo, useRef, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useUi } from '@dloizides/ui-feedback';

import { TierHandle } from './components/TierHandle';
import { moveHandle, pixelsToValue, tierSpans, valueToRatio } from './timeTierSliderModel';

import type { TierHandleActions } from './components/TierHandle';
import type { LayoutChangeEvent } from 'react-native';

const TRACK_HEIGHT = 8;
const HALF = 2;
const PERCENT = 100;

const styles = StyleSheet.create({
  segment: { borderRadius: TRACK_HEIGHT / HALF, height: TRACK_HEIGHT, position: 'absolute' },
  track: { height: MIN_TOUCH_TARGET_PX, width: '100%' },
  trackLine: {
    borderRadius: TRACK_HEIGHT / HALF,
    height: TRACK_HEIGHT,
    position: 'absolute',
    top: (MIN_TOUCH_TARGET_PX - TRACK_HEIGHT) / HALF,
    width: '100%',
  },
});

export interface TimeTierSliderProps {
  values: readonly number[];
  min: number;
  max: number;
  step: number;
  minGap?: number;
  onChange: (values: number[]) => void;
  formatValue: (value: number) => string;
  handleLabel: (index: number) => string;
  handleHint: string;
  tierColors?: readonly string[];
  disabled?: boolean;
  testID: string;
}

const IDLE_ACTIONS: TierHandleActions = { onDrag: () => undefined, onDragEnd: () => undefined, onDragStart: () => undefined, onStep: () => undefined };

const percent = (ratio: number): `${number}%` => `${ratio * PERCENT}%`;

/** A track split into tiers whose boundaries are handles dragged to the exact switch moment. */
export const TimeTierSlider = (props: TimeTierSliderProps): React.ReactElement => {
  const { values, min, max, step, onChange, disabled = false, testID } = props;
  const { theme } = useUi();
  const [width, setWidth] = useState(0);
  const [draft, setDraft] = useState<number[] | null>(null);
  const dragStart = useRef<readonly number[]>(values);
  const limits = useMemo(() => ({ max, min, minGap: props.minGap ?? step }), [max, min, props.minGap, step]);
  const shown = draft ?? values;
  const primary = theme.palette.primary;
  const colors = props.tierColors ?? [primary['300'], primary['500'], primary['700']];
  const actions = useMemo<TierHandleActions[]>(
    () =>
      values.map((_value, index) => ({
        onDrag: (dx: number) => {
          const from = dragStart.current;
          setDraft(moveHandle(from, index, (from[index] ?? min) + pixelsToValue(dx, width, limits), limits));
        },
        onDragEnd: () =>
          setDraft((current) => {
            if (current !== null) onChange(current);
            return null;
          }),
        onDragStart: () => {
          dragStart.current = values;
        },
        onStep: (direction: number) => onChange(moveHandle(values, index, (values[index] ?? min) + direction * step, limits)),
      })),
    [values, width, limits, onChange, step, min]
  );
  return (
    <View
      style={styles.track}
      testID={testID}
      onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
    >
      <View style={[styles.trackLine, { backgroundColor: theme.colors.border }]}>
        {tierSpans(shown, limits).map((span, index) => (
          <View
            key={`tier-${String(index)}`}
            style={[
              styles.segment,
              { backgroundColor: colors[index % colors.length] ?? theme.colors.border, left: percent(span.start), width: percent(span.end - span.start) },
            ]}
            testID={`${testID}-tier-${String(index)}`}
          />
        ))}
      </View>
      {shown.map((value, index) => (
        <TierHandle
          actions={actions[index] ?? IDLE_ACTIONS}
          disabled={disabled}
          fillColor={theme.colors.surface}
          hint={props.handleHint}
          key={`handle-${String(index)}`}
          label={props.handleLabel(index)}
          left={valueToRatio(value, limits) * width}
          ringColor={colors[(index + 1) % colors.length] ?? theme.colors.border}
          testID={`${testID}-handle-${String(index)}`}
          valueText={props.formatValue(value)}
        />
      ))}
    </View>
  );
};
