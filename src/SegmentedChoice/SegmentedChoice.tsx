import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { DISABLED_OPACITY } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import type { FormDensity } from '../ChoiceCards/FormDensity';
import { useRadioKeyboard } from '../ChipSelector/hooks/useRadioKeyboard';

import { filledSegmentStyle, filledSegmentTone } from './filledSegment';
import { SegmentLook } from './SegmentLook';
import { segmentTone } from './segmentTone';

const RADIUS_PX = 8;
const BAR_PX = 3;
const PAD_H_PX = 8;
const LABEL_SIZE = 13;
const COMPACT_ROW_PX = 44;
const TICK = '✓ ';

const styles = StyleSheet.create({
  filledGroup: { flexDirection: 'row' },
  filledOff: { opacity: DISABLED_OPACITY },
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
  compactSegment: { minHeight: COMPACT_ROW_PX },
  compactLabel: { fontSize: LABEL_SIZE },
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
  /** `compact` draws 44 px segments with 13 px text; default `regular`. */
  density?: FormDensity;
  /** `Filled` paints the picked segment in the theme primary; default `Tinted`. */
  look?: SegmentLook;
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
  density = 'regular',
  look = SegmentLook.Tinted,
}: SegmentedChoiceProps<T>): React.ReactElement => {
  const { theme } = useUi();
  const compact = density === 'compact';
  const isFilled = look === SegmentLook.Filled;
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
      style={isFilled ? [styles.filledGroup, disabled ? styles.filledOff : null] : [styles.group, { borderColor: theme.colors.border }]}
      testID={testID}
      {...radio.groupProps}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        const tone = isFilled ? filledSegmentTone(theme, selected) : segmentTone(theme, selected);
        const box = isFilled ? filledSegmentStyle(tone, index, options.length) : { backgroundColor: tone.fill, borderBottomColor: tone.bar };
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
            style={[styles.segment, compact ? styles.compactSegment : null, box]}
            tabIndex={radio.tabIndexFor(index)}
            testID={`${testID}-${String(option.value)}`}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.label, compact ? styles.compactLabel : null, { color: tone.ink }]}>{selected ? `${TICK}${option.label}` : option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};
