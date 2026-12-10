import React, { useState } from 'react';
import { View } from 'react-native';

import { CountryMultiField, type CountryMultiFieldLabels } from '../CountryMultiField/CountryMultiField';

const LABELS: CountryMultiFieldLabels = {
  searchPlaceholder: 'showcase.countryMulti.search',
  optionHint: 'showcase.countryMulti.optionHint',
  removeLabel: (name) => `showcase.countryMulti.remove ${name}`,
  removeHint: 'showcase.countryMulti.removeHint',
  noMatches: 'showcase.countryMulti.noMatches',
};

/** Showcase story: CountryMultiField with two countries picked as flag chips over the searchable flagged check list. */
export const CountryMultiFieldShowcase = (): React.ReactElement => {
  const [values, setValues] = useState<string[]>(['CY', 'GR']);
  return (
    <View testID="showcase-country-multi">
      <CountryMultiField accessibilityHint="showcase.countryMulti.hint" accessibilityLabel="showcase.countryMulti.label" labels={LABELS} testID="showcase-country-multi-field" values={values} onChange={setValues} />
    </View>
  );
};
