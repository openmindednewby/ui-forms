import React from 'react';

import { View } from 'react-native';

import { CONTROL_GAP_PX } from '@dloizides/design-tokens';

import { SelectControl } from '../SelectControl/SelectControl';

const OPTIONS = [{ label: 'showcase.select.passed', value: 'passed' }, { label: 'showcase.select.failed', value: 'failed' }];
const noop = (): void => undefined;

/** Showcase story: field and native select at the shared 32 px control height on wide windows, 12 px apart. */
export const ControlHeightFieldsShowcase = (): React.ReactElement => (
  <View style={{ gap: CONTROL_GAP_PX }} testID="control-height-fields">
    <SelectControl accessibilityLabel="showcase.controlHeight.menu" options={OPTIONS} testID="control-height-menu" value="passed" onChange={noop} />
    <SelectControl native accessibilityLabel="showcase.controlHeight.native" options={OPTIONS} testID="control-height-native" value="passed" onChange={noop} />
  </View>
);
