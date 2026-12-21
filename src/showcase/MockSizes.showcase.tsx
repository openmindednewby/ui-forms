import React from 'react';
import { View } from 'react-native';

import { CHECK_CARD_ROOMY_PAD, CheckOption } from '../CheckOption/CheckOption';
import { CheckboxLookProvider } from '../FormCheckbox/checkboxLook';
import { FormCheckbox } from '../FormCheckbox/FormCheckbox';
import { NUMBERED_SECTION_FIXED_LINES, NumberedSection } from '../NumberedSection/NumberedSection';

const noop = (): void => undefined;

/** Showcase story: the 18 px `medium` checkbox beside the default 20 px one, a bordered check card at 5 / 12 px and at 8 / 12 px padding, and a numbered section with font and with fixed 19 / 24 px lines. */
export const MockSizesShowcase = (): React.ReactElement => (
  <View testID="showcase-mock-sizes">
    <FormCheckbox value accessibilityHint="showcase.sizes.checkHint" label="showcase.sizes.defaultBox" testID="showcase-sizes-box-default" onValueChange={noop} />
    <CheckboxLookProvider look="medium">
      <FormCheckbox value accessibilityHint="showcase.sizes.checkHint" label="showcase.sizes.mediumBox" testID="showcase-sizes-box-medium" onValueChange={noop} />
    </CheckboxLookProvider>
    <CheckOption bordered checked accessibilityHint="showcase.sizes.checkHint" density="compact" hint="showcase.sizes.cardHint" hintPadding={false} label="showcase.sizes.defaultPad" testID="showcase-sizes-card-default" onToggle={noop} />
    <CheckOption bordered checked accessibilityHint="showcase.sizes.checkHint" cardStyle={CHECK_CARD_ROOMY_PAD} density="compact" hint="showcase.sizes.cardHint" hintPadding={false} label="showcase.sizes.roomyPad" testID="showcase-sizes-card-roomy" onToggle={noop} />
    <NumberedSection step={1} testID="showcase-sizes-section-font" title="showcase.sizes.fontLines"><></></NumberedSection>
    <NumberedSection lines={NUMBERED_SECTION_FIXED_LINES} step={2} testID="showcase-sizes-section-fixed" title="showcase.sizes.fixedLines"><></></NumberedSection>
  </View>
);
