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
const CAUTION: ReadonlyArray<ChoiceCardOption<'a' | 'b'>> = [
  { value: 'a', title: 'showcase.compact.optionA', line: '', accessibilityHint: 'showcase.compact.optionAHint' },
  { value: 'b', title: 'showcase.compact.optionB', line: 'showcase.compact.optionBLine', accessibilityHint: 'showcase.compact.optionBHint', cautionColor: 'darkgoldenrod' },
];
const SEGMENTS = [
  { value: 'a', label: 'showcase.compact.optionA' },
  { value: 'b', label: 'showcase.compact.optionB' },
];

/** Showcase story: compact ChoiceCards (46.3 px title only, 67.7 px with a line, 12 px gaps) side by side and stacked, a compact 44 px SegmentedChoice, and compact checkbox rows without a hint, with a padded hint (49.7 px) an unpadded hint, a 12 px card line, a left-bar mark, a chosen caution card and bordered check cards, one locked on. */
export const CompactDensityShowcase = (): React.ReactElement => (
  <View testID="showcase-compact-density">
    <ChoiceCards accessibilityLabel="showcase.compact.group" density="compact" options={OPTIONS} testID="showcase-compact-cards" value="a" onChange={noop} />
    <ChoiceCards stacked accessibilityLabel="showcase.compact.group" density="compact" options={OPTIONS} testID="showcase-compact-cards-stacked" value="b" onChange={noop} />
    <ChoiceCards stacked accessibilityLabel="showcase.compact.group" density="compact" options={LINED} testID="showcase-compact-cards-lined" value="a" onChange={noop} />
    <ChoiceCards accessibilityLabel="showcase.compact.group" density="compact" lineSize={12} options={LINED} testID="showcase-compact-cards-line12" value="a" onChange={noop} />
    <ChoiceCards accessibilityLabel="showcase.compact.group" density="compact" options={LINED} selectedMark="bar" testID="showcase-compact-cards-bar" value="b" onChange={noop} />
    <ChoiceCards accessibilityLabel="showcase.compact.group" options={CAUTION} testID="showcase-cards-caution" value="b" onChange={noop} />
    <SegmentedChoice density="compact" label="showcase.compact.group" optionAccessibilityHint="showcase.compact.optionAHint" options={SEGMENTS} testID="showcase-compact-segments" value="a" onChange={noop} />
    <CheckOption checked accessibilityHint="showcase.compact.checkHint" density="compact" label="showcase.compact.checkOne" testID="showcase-compact-check-1" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" label="showcase.compact.checkTwo" testID="showcase-compact-check-2" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" hint="showcase.compact.checkHintLine" label="showcase.compact.checkThree" testID="showcase-compact-check-3" onToggle={noop} />
    <CheckOption accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" hint="showcase.compact.checkHintLine" hintPadding={false} label="showcase.compact.checkFour" testID="showcase-compact-check-4" onToggle={noop} />
    <CheckOption bordered checked accessibilityHint="showcase.compact.checkHint" density="compact" label="showcase.compact.checkOne" testID="showcase-compact-check-card" onToggle={noop} />
    <CheckOption bordered checked locked accessibilityHint="showcase.compact.checkHint" density="compact" label="showcase.compact.checkTwo" testID="showcase-compact-check-locked" onToggle={noop} />
    <CheckOption bordered checked accessibilityHint="showcase.compact.checkHint" density="compact" hint="showcase.compact.checkHintLine" hintPadding={false} label="showcase.compact.checkFive" testID="showcase-compact-check-5" onToggle={noop} />
    <CheckOption bordered accessibilityHint="showcase.compact.checkHint" checked={false} density="compact" label="showcase.compact.checkSix" testID="showcase-compact-check-6" onToggle={noop} />
    <CheckOption bordered checked locked accessibilityHint="showcase.compact.checkHint" density="compact" label="showcase.compact.checkSeven" testID="showcase-compact-check-7" onToggle={noop} />
  </View>
);
