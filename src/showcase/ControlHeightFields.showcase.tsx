import React from 'react';

import { View } from 'react-native';

import { CONTROL_GAP_PX } from '@dloizides/design-tokens';
import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { SelectControl } from '../SelectControl/SelectControl';

const OPTIONS = [{ label: 'showcase.select.passed', value: 'passed' }, { label: 'showcase.select.failed', value: 'failed' }];
const noop = (): void => undefined;

export interface ControlHeightFieldsShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: field and native select at the shared 32 px control height on wide windows, 12 px apart. */
export const ControlHeightFieldsShowcase = ({ theme }: ControlHeightFieldsShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: CONTROL_GAP_PX }}>
      <SelectControl accessibilityLabel="showcase.controlHeight.menu" options={OPTIONS} testID="control-height-menu" value="passed" onChange={noop} />
      <SelectControl native accessibilityLabel="showcase.controlHeight.native" options={OPTIONS} testID="control-height-native" value="passed" onChange={noop} />
    </View>
  </UiProvider>
);
