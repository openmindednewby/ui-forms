import React from 'react';
import { View } from 'react-native';

import { SelectControl } from '../SelectControl/SelectControl';
import { SelectLookProvider } from '../SelectControl/selectLook';

const TRANSPARENT = 'transparent';
const OPTIONS = [{ value: 'a', label: 'showcase.selectWeight.first' }, { value: 'b', label: 'showcase.selectWeight.second' }];
const noop = (): void => undefined;

/** Showcase story: a chip select with its border and fill off and its label at 600, read as part of a sentence. */
export const SelectTextWeightShowcase = (): React.ReactElement => (
  <View testID="showcase-select-weight">
    <SelectLookProvider backgroundColor={TRANSPARENT} borderColor={TRANSPARENT} look="chip" textWeight="600">
      <SelectControl accessibilityHint="showcase.selectWeight.hint" accessibilityLabel="showcase.selectWeight.label" options={OPTIONS} testID="showcase-select-weight-control" value="a" onChange={noop} />
    </SelectLookProvider>
  </View>
);
