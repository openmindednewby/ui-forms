import React from 'react';
import { View } from 'react-native';

import { ChoiceChips } from '../ChoiceChips/ChoiceChips';

const noop = (): void => undefined;
const OPTIONS = [
  { value: 'a', label: 'showcase.choiceChips.optionA' },
  { value: 'b', label: 'showcase.choiceChips.optionB' },
  { value: 'c', label: 'showcase.choiceChips.optionC' },
];

/** Showcase story: ChoiceChips in the default outline look, and the solid look with the label kept for assistive tech only. */
export const ChoiceChipsLookShowcase = (): React.ReactElement => (
  <View testID="showcase-choice-chips-look">
    <ChoiceChips label="showcase.choiceChips.label" optionAccessibilityHint="showcase.choiceChips.hint" options={OPTIONS} testID="showcase-choice-chips-outline" value="a" onChange={noop} />
    <ChoiceChips labelHidden label="showcase.choiceChips.label" optionAccessibilityHint="showcase.choiceChips.hint" options={OPTIONS} testID="showcase-choice-chips-solid" value="b" variant="solid" onChange={noop} />
  </View>
);
