import React, { useEffect, useRef } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { DISABLED_OPACITY } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { buildChipColors } from '../../ChipSelector/utils/chipColors';
import { readableChipInk } from '../../ChipSelector/utils/chipInk';
import { RemainingMenu } from '../../MultiSelectField/components/RemainingMenu';
import { useMultiSelect } from '../../MultiSelectField/hooks/useMultiSelect';
import { addTriggerProps } from '../../MultiSelectField/utils/addTriggerProps';

import type { FieldChildContext } from '../../Field/Field';
import type { MultiChipFieldProps } from '../MultiChipField';

const REMOVE_GLYPH = '×';
const ADD_GLYPH = '+';
const BOX_GAP = 8;
const CHIP_PAD_H = 12;
const CHIP_RADIUS = 8;
const CHIP_FONT = 14;
const GLYPH_FONT = 18;

const styles = StyleSheet.create({
  box: { flexDirection: 'row', flexWrap: 'wrap', gap: BOX_GAP },
  off: { opacity: DISABLED_OPACITY },
  anchor: { maxWidth: '100%' },
  chip: {
    alignItems: 'center',
    borderRadius: CHIP_RADIUS,
    borderWidth: 1,
    flexDirection: 'row',
    gap: BOX_GAP,
    maxWidth: '100%',
    minHeight: MIN_TOUCH_TARGET_PX,
    paddingHorizontal: CHIP_PAD_H,
  },
  add: { borderStyle: 'dashed' },
  text: { flexShrink: 1, fontSize: CHIP_FONT, fontWeight: '600' },
  glyph: { fontSize: GLYPH_FONT, fontWeight: '600' },
});

type ChipsBoxProps = Omit<MultiChipFieldProps, 'hint' | 'error'> & { context: FieldChildContext };

/** True on the web while some element has the focus; a removed chip leaves it on the page body. */
function isFocusHeld(): boolean {
  if (typeof document === 'undefined') return false;
  return document.activeElement !== null && document.activeElement !== document.body;
}

/** The chips and the add button of a `MultiChipField`; after a removal the add button takes the focus. */
export function ChipsBox({ context, label, accessibilityHint, values, options, onChange, placeholder, chipLabels, testID, disabled = false }: ChipsBoxProps): React.ReactElement {
  const { colors, palette } = useUi().theme;
  const anchorRef = useRef<View>(null);
  const addRef = useRef<View>(null);
  const removing = useRef<string | null>(null);
  const select = useMultiSelect({ values, options, onChange, disabled, triggerRef: addRef });
  const { primary, borderStrong } = buildChipColors(colors, palette);
  const fill = palette.primary['50'] ?? colors.surfaceElevated;
  const ink = { color: readableChipInk([primary, colors.text], [fill]) };
  const addInk = { color: colors.text };

  useEffect(() => {
    const removed = removing.current;
    removing.current = null;
    if (removed === null || values.includes(removed) || isFocusHeld()) return;
    addRef.current?.focus();
  }, [values]);

  const remove = (value: string): void => {
    removing.current = value;
    select.remove(value);
  };

  return (
    <View aria-labelledby={context.labelId} role="group" style={[styles.box, disabled ? styles.off : null]} testID={`${testID}-box`}>
      {select.chosen.map((option) => (
        <Pressable
          key={option.value}
          accessibilityHint={chipLabels.removeHint}
          accessibilityLabel={chipLabels.removeLabel(option.label)}
          accessibilityRole="button"
          disabled={disabled}
          style={[styles.chip, { backgroundColor: fill, borderColor: primary }]}
          testID={`${testID}-chip-${option.value}`}
          onPress={() => { remove(option.value); }}
        >
          <Text numberOfLines={1} style={[styles.text, ink]}>{option.label}</Text>
          <Text aria-hidden style={[styles.glyph, ink]}>{REMOVE_GLYPH}</Text>
        </Pressable>
      ))}
      <View ref={anchorRef} style={styles.anchor}>
        <Pressable
          {...addTriggerProps(select, testID)}
          ref={addRef}
          accessibilityHint={accessibilityHint}
          accessibilityLabel={`${label}: ${placeholder}`}
          aria-describedby={context.describedById}
          style={[styles.chip, styles.add, { backgroundColor: colors.surface, borderColor: borderStrong }, select.canAdd || disabled ? null : styles.off]}
        >
          <Text aria-hidden style={[styles.glyph, addInk]}>{ADD_GLYPH}</Text>
          <Text numberOfLines={1} style={[styles.text, addInk]}>{placeholder}</Text>
        </Pressable>
        <RemainingMenu anchorRef={anchorRef} label={label} optionHint={accessibilityHint} select={select} testID={testID} />
      </View>
    </View>
  );
}
