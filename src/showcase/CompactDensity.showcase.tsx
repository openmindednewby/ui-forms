import React from 'react';
import { View } from 'react-native';

import { CheckOption } from '../CheckOption/CheckOption';
import { ChoiceCards, type ChoiceCardOption } from '../ChoiceCards/ChoiceCards';
import { SegmentedChoice } from '../SegmentedChoice/SegmentedChoice';

const noop = (): void => undefined;
const OPTIONS: ReadonlyArray<ChoiceCardOption<'a' | 'b'>> = [
  { value: 'a', title: 'showcase.compact.optionA', line: '', accessibilityHint: 'showcase.compact.optionAHint' },
  { value: 'b', title: 'showcase.compact.optionB', line: '', accessibilityHint: 'showcase.compact.optionBHint' },
];
const LINED: ReadonlyArray<ChoiceCardOption<'a' | 'b'>> = [
  { value: 'a', title: 'showcase.compact.optionA', line: '', accessibilityHint: 'showcase.compact.optionAHint' },
  { value: 'b', title: 'showcase.compact.optionB', line: 'showcase.compact.optionBLine', accessibilityHint: 'showcase.compact.optionBHint' },
];
const SEGMENTS = [
  { value: 'a', label: 'showcase.compact.optionA' },
  { value: 'b', label: 'showcase.compact.optionB' },
];

/** Showcase story: compact ChoiceCards (46.3 px title only, 67.7 px with a line, 12 px gaps) side by side and stacked, a compact 44 px SegmentedChoice, and compact checkbox rows without a hint, with a padded hint (49.7 px) and an unpadded hint. */
export const CompactDensityShowcase = (): React.ReactElement => (
  <View testID="showcase-compact-density">
    <ChoiceCards accessibilityLabel="showcase.compact.group" density="compact" options={OPTIONS} testID="showcase-compact-cards" value="a" onChange={noop} />
    <ChoiceCards stacked accessibilityLabel="showcase.compact.group" density="compact" options={OPTIONS} testID="showcase-compact-cards-stacked" value="b" onChange={noop} />
    <ChoiceCards stacked accessibilityLabel="showcase.compact.group" density="compact" options={LINED} testID="showcase-compact-cards-lined" value="a" onChange={noop} />
    <SegmentedChoice density="compact" label="showcase.compact.group" optionAccessibilityHint="showcase.compact.optionAHint" options={SEGMENTS} testID="showcase-compact-segments" value="a" onChange={noop} />
    <CheckOption checked accessibilityHint="showcase.compact.checkHint" density="compact" label="showcase.compact.checkOne" testID="showcase-compact-check-1" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" label="showcase.compact.checkTwo" testID="showcase-compact-check-2" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" hint="showcase.compact.checkHintLine" label="showcase.compact.checkThree" testID="showcase-compact-check-3" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" hint="showcase.compact.checkHintLine" hintPadding={false} label="showcase.compact.checkFour" testID="showcase-compact-check-4" onToggle={noop} />
  </View>
);
