import React from 'react';
import { View } from 'react-native';

import { CheckOption } from '../CheckOption/CheckOption';
import { ChoiceCards, type ChoiceCardOption } from '../ChoiceCards/ChoiceCards';

const noop = (): void => undefined;
const OPTIONS: ReadonlyArray<ChoiceCardOption<'a' | 'b'>> = [
  { value: 'a', title: 'showcase.compact.optionA', line: '', accessibilityHint: 'showcase.compact.optionAHint' },
  { value: 'b', title: 'showcase.compact.optionB', line: '', accessibilityHint: 'showcase.compact.optionBHint' },
];

/** Showcase story: compact ChoiceCards (44 px, 13 px text) side by side and stacked, above two compact 44 px checkbox rows. */
export const CompactDensityShowcase = (): React.ReactElement => (
  <View testID="showcase-compact-density">
    <ChoiceCards accessibilityLabel="showcase.compact.group" density="compact" options={OPTIONS} testID="showcase-compact-cards" value="a" onChange={noop} />
    <ChoiceCards stacked accessibilityLabel="showcase.compact.group" density="compact" options={OPTIONS} testID="showcase-compact-cards-stacked" value="b" onChange={noop} />
    <CheckOption checked accessibilityHint="showcase.compact.checkHint" density="compact" label="showcase.compact.checkOne" testID="showcase-compact-check-1" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" label="showcase.compact.checkTwo" testID="showcase-compact-check-2" onToggle={noop} />
  </View>
);
