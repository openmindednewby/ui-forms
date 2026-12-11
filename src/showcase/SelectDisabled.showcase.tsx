import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { SelectControl } from '../SelectControl/SelectControl';

const GAP = 8;
const OPTIONS = [{ label: 'showcase.select.passed', value: 'passed' }, { label: 'showcase.select.failed', value: 'failed' }];
const noop = (): void => undefined;

export interface SelectDisabledShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: SelectControl enabled beside disabled, as menu and as native select. */
export const SelectDisabledShowcase = ({ theme }: SelectDisabledShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: GAP }}>
      <SelectControl accessibilityLabel="showcase.select.enabled" options={OPTIONS} testID="select-enabled" value="passed" onChange={noop} />
      <SelectControl disabled accessibilityLabel="showcase.select.disabled" options={OPTIONS} testID="select-disabled" value="passed" onChange={noop} />
      <SelectControl disabled native accessibilityLabel="showcase.select.disabledNative" options={OPTIONS} testID="select-disabled-native" value="passed" onChange={noop} />
    </View>
  </UiProvider>
);
