import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useUi } from '@dloizides/ui-feedback';

import { useRadioKeyboard } from '../ChipSelector/hooks/useRadioKeyboard';

import { segmentTone } from './segmentTone';

const RADIUS_PX = 8;
const BAR_PX = 3;
const PAD_H_PX = 8;
const LABEL_SIZE = 13;
const TICK = '✓ ';

const styles = StyleSheet.create({
  group: { borderRadius: RADIUS_PX, borderWidth: StyleSheet.hairlineWidth, flexDirection: 'row', overflow: 'hidden' },
  label: { fontSize: LABEL_SIZE, fontWeight: '600', textAlign: 'center' },
  segment: {
    alignItems: 'center',
    borderBottomWidth: BAR_PX,
    flex: 1,
    justifyContent: 'center',
    minHeight: MIN_TOUCH_TARGET_PX,
    paddingHorizontal: PAD_H_PX,
  },
});

export interface SegmentedOption<T> {
  value: T;
  label: string;
}

export interface SegmentedChoiceProps<T> {
  label: string;
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  optionAccessibilityHint: string;
  testID: string;
  disabled?: boolean;
}

/** A two- or three-way radio group drawn as equal touch-floor segments; the picked one is tinted, ticked and underlined. */
export const SegmentedChoice = <T extends string | number>({
  label,
  options,
  value,
  onChange,
  optionAccessibilityHint,
  testID,
  disabled = false,
}: SegmentedChoiceProps<T>): React.ReactElement => {
  const { theme } = useUi();
  const radio = useRadioKeyboard({
    enabled: true,
    disabled,
    values: options.map((option) => option.value),
    selectedIndex: options.findIndex((option) => option.value === value),
    onChange,
  });
  return (
    <View
      accessibilityLabel={label}
      role="radiogroup"
      style={[styles.group, { borderColor: theme.colors.border }]}
      testID={testID}
      {...radio.groupProps}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        const tone = segmentTone(theme, selected);
        return (
          <Pressable
            key={String(option.value)}
            ref={radio.chipRef(index) as React.Ref<View>}
            accessibilityHint={optionAccessibilityHint}
            accessibilityLabel={option.label}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, disabled }}
            aria-checked={selected}
            disabled={disabled}
            style={[styles.segment, { backgroundColor: tone.fill, borderBottomColor: tone.bar }]}
            tabIndex={radio.tabIndexFor(index)}
            testID={`${testID}-${String(option.value)}`}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.label, { color: tone.ink }]}>{selected ? `${TICK}${option.label}` : option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};
