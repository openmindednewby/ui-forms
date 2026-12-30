import React, { useRef } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { DISABLED_OPACITY } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { controlStyles as s } from '../controls/controlStyles';
import { Field } from '../Field/Field';
import { RemainingMenu } from './components/RemainingMenu';
import { SelectedChip } from './components/SelectedChip';
import { useMultiSelect } from './hooks/useMultiSelect';

import type { ControlOption } from '../controls/controlTypes';
import type { FieldLabelVariant } from '../Field/labelVariants';

const CHEVRON_DOWN = '▾';
const CHEVRON_UP = '▴';
const BOX_GAP = 6;
const TRIGGER_MIN_WIDTH = 96;

const styles = StyleSheet.create({
  box: { flexWrap: 'wrap', justifyContent: 'flex-start', gap: BOX_GAP },
  off: { opacity: DISABLED_OPACITY },
  trigger: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: MIN_TOUCH_TARGET_PX,
    minWidth: TRIGGER_MIN_WIDTH,
  },
});

export interface MultiSelectChipLabels {
  removeLabel: (optionLabel: string) => string;
  removeHint: string;
}

export interface MultiSelectFieldProps {
  label: string;
  accessibilityHint: string;
  values: readonly string[];
  options: readonly ControlOption[];
  onChange: (values: string[]) => void;
  placeholder: string;
  chipLabels: MultiSelectChipLabels;
  testID: string;
  labelVariant?: FieldLabelVariant;
  hint?: string;
  error?: string;
  /** Locks the field: dimmed, no chip can be removed and the menu does not open. */
  disabled?: boolean;
}

type MultiSelectBoxProps = Omit<MultiSelectFieldProps, 'labelVariant' | 'hint' | 'error'> & { labelId: string };

function MultiSelectBox(props: MultiSelectBoxProps): React.ReactElement {
  const { label, accessibilityHint, values, options, onChange, placeholder, chipLabels, testID, labelId, disabled = false } = props;
  const { colors } = useUi().theme;
  const anchorRef = useRef<View>(null);
  const select = useMultiSelect({ values, options, onChange, disabled });
  const { chosen, summary, isOpen, canAdd } = select;
  const chipColors = { text: colors.text, border: colors.border, surface: colors.surface };

  return (
    <View ref={anchorRef} style={s.anchor}>
      <View style={[s.selectTrigger, styles.box, { borderColor: colors.border, backgroundColor: colors.surfaceElevated }, disabled ? styles.off : null]} testID={`${testID}-box`}>
        {chosen.map((option) => (
          <SelectedChip
            key={option.value}
            colors={chipColors}
            disabled={disabled}
            option={option}
            removeHint={chipLabels.removeHint}
            removeLabel={chipLabels.removeLabel(option.label)}
            testID={`${testID}-chip-${option.value}`}
            onRemove={select.remove}
          />
        ))}
        <Pressable
          accessibilityHint={accessibilityHint}
          accessibilityLabel={`${label}: ${summary}`}
          accessibilityRole="button"
          accessibilityState={{ expanded: isOpen, disabled: !canAdd }}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          aria-labelledby={labelId}
          disabled={!canAdd}
          style={styles.trigger}
          testID={`${testID}-trigger`}
          onPress={select.toggle}
        >
          <Text numberOfLines={1} style={[s.selectTriggerText, { color: colors.textSecondary }]}>{placeholder}</Text>
          <Text aria-hidden style={[s.chevron, { color: colors.textSecondary }]}>{isOpen ? CHEVRON_UP : CHEVRON_DOWN}</Text>
        </Pressable>
      </View>
      <RemainingMenu anchorRef={anchorRef} optionHint={accessibilityHint} select={select} testID={testID} />
    </View>
  );
}

/** A labelled select that holds several values, shown as removable chips inside the select box. */
export const MultiSelectField = ({ labelVariant, hint, error, ...boxProps }: MultiSelectFieldProps): React.ReactElement => (
  <Field error={error} hint={hint} label={boxProps.label} labelVariant={labelVariant}>
    {({ labelId }) => <MultiSelectBox {...boxProps} labelId={labelId} />}
  </Field>
);

export default MultiSelectField;
