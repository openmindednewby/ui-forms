import React, { useState } from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { DatePickerProvider } from '../DatePicker/hooks/useDatePickerConfig';
import { Field } from '../Field/Field';
import { FormField } from '../FormField/FormField';
import { FormCell, FormGrid } from '../FormGrid';
import { MonthField } from '../MonthField';
import { MultiChipField } from '../MultiChipField';
import { MultiSelectField } from '../MultiSelectField/MultiSelectField';
import { SegmentedChoice } from '../SegmentedChoice/SegmentedChoice';
import { SegmentLook } from '../SegmentedChoice/SegmentLook';

const GAP = 12;
const PAIR_WIDTH = 140;
const KINDS = [{ value: 'one', label: 'showcase.looks.one' }, { value: 'two', label: 'showcase.looks.two' }];
const MONTHS = [{ value: '2026-12', label: 'December 2026' }, { value: '2027-07', label: 'July 2027' }];
const CHIP_LABELS = { removeLabel: (label: string): string => `showcase.looks.remove ${label}`, removeHint: 'showcase.looks.removeHint' };
const noop = (): void => undefined;

export interface FilledFormLooksShowcaseProps {
  theme: UiTheme;
}

const FormLooks = ({ disabled }: { disabled: boolean }): React.ReactElement => {
  const id = disabled ? 'looks-off' : 'looks';
  const [kind, setKind] = useState('one');
  const [first, setFirst] = useState('2026-11');
  const [last, setLast] = useState('');
  const [extra, setExtra] = useState<string[]>(['2026-12']);
  const chips = { accessibilityHint: 'showcase.looks.addHint', chipLabels: CHIP_LABELS, disabled, options: MONTHS, placeholder: 'showcase.looks.add', values: extra, onChange: setExtra };
  return (
    <View style={{ gap: GAP }} testID={id}>
      <FormGrid basis={PAIR_WIDTH} gap={GAP} minWidth={PAIR_WIDTH} testID={`${id}-kind-row`}>
        <FormCell><FormField label="showcase.looks.name" readOnly={disabled} testID={`${id}-name`} value="showcase.looks.nameValue" onChangeText={noop} /></FormCell>
        <FormCell>
          <Field label="showcase.looks.kind">{() => <SegmentedChoice disabled={disabled} label="showcase.looks.kind" look={SegmentLook.Filled} optionAccessibilityHint="showcase.looks.kindHint" options={KINDS} testID={`${id}-kind`} value={kind} onChange={setKind} />}</Field>
        </FormCell>
      </FormGrid>
      <FormGrid basis={PAIR_WIDTH} gap={GAP} minWidth={PAIR_WIDTH} testID={`${id}-month-row`}>
        <FormCell><MonthField accessibilityHint="showcase.looks.monthHint" disabled={disabled} label="showcase.looks.first" placeholder="showcase.looks.pick" testID={`${id}-first`} value={first} onChange={setFirst} /></FormCell>
        <FormCell><MonthField accessibilityHint="showcase.looks.monthHint" disabled={disabled} emptyChoice="showcase.looks.noEnd" label="showcase.looks.last" min={first} testID={`${id}-last`} value={last} onChange={setLast} /></FormCell>
      </FormGrid>
      <MultiChipField {...chips} label="showcase.looks.chips" testID={`${id}-chips`} />
      <MultiSelectField {...chips} label="showcase.looks.select" testID={`${id}-select`} />
    </View>
  );
};

/** Showcase story: the filled SegmentedChoice, MonthField with a fixed and an empty choice, MultiChipField and MultiSelectField, enabled, disabled and with an error. */
export const FilledFormLooksShowcase = ({ theme }: FilledFormLooksShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <DatePickerProvider today="2026-11-16">
      <View style={{ gap: GAP + GAP }}>
        <FormLooks disabled={false} />
        <FormLooks disabled />
        <MonthField accessibilityHint="showcase.looks.monthHint" error="showcase.looks.error" label="showcase.looks.last" testID="looks-error" value="2026-10" onChange={noop} />
      </View>
    </DatePickerProvider>
  </UiProvider>
);
