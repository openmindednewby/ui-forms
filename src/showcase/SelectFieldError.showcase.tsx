import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { FormField } from '../FormField/FormField';
import { SelectField } from '../SelectField/SelectField';

const GAP = 8;
const OPTIONS = [{ label: 'showcase.selectField.choose', value: '' }, { label: 'showcase.selectField.first', value: 'first' }];
const noop = (): void => undefined;

export interface SelectFieldErrorShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a required SelectField with a hint and an error, between a plain one and a text field with the same error. */
export const SelectFieldErrorShowcase = ({ theme }: SelectFieldErrorShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: GAP }}>
      <SelectField accessibilityHint="showcase.selectField.pick" label="showcase.selectField.plain" options={OPTIONS} testID="select-field-plain" value="first" onChange={noop} />
      <SelectField required accessibilityHint="showcase.selectField.pick" error="showcase.selectField.error" hint="showcase.selectField.hint" label="showcase.selectField.refused" options={OPTIONS} testID="select-field-error" value="" onChange={noop} />
      <FormField required accessibilityHint="showcase.selectField.type" error="showcase.selectField.error" label="showcase.selectField.text" testID="select-field-beside" value="" onChangeText={noop} />
    </View>
  </UiProvider>
);
