import React, { useState } from 'react';
import { View } from 'react-native';

import { CountryListLook } from '../CountryMultiField/CountryListLook';
import { CountryMultiField, type CountryMultiFieldLabels } from '../CountryMultiField/CountryMultiField';

const SPACED_LIST_HEIGHT = 240;

const LABELS: CountryMultiFieldLabels = {
  searchPlaceholder: 'showcase.countryMulti.search',
  optionHint: 'showcase.countryMulti.optionHint',
  removeLabel: (name) => `showcase.countryMulti.remove ${name}`,
  removeHint: 'showcase.countryMulti.removeHint',
  noMatches: 'showcase.countryMulti.noMatches',
};

/** Showcase story: CountryMultiField with two countries picked as flag chips over the searchable flagged check list, then the spaced look with a 240 px list. */
export const CountryMultiFieldShowcase = (): React.ReactElement => {
  const [values, setValues] = useState<string[]>(['CY', 'GR']);
  return (
    <View testID="showcase-country-multi">
      <CountryMultiField accessibilityHint="showcase.countryMulti.hint" accessibilityLabel="showcase.countryMulti.label" labels={LABELS} testID="showcase-country-multi-field" values={values} onChange={setValues} />
      <CountryMultiField accessibilityHint="showcase.countryMulti.hint" accessibilityLabel="showcase.countryMulti.label" labels={LABELS} listMaxHeight={SPACED_LIST_HEIGHT} look={CountryListLook.Spaced} testID="showcase-country-multi-spaced" values={values} onChange={setValues} />
    </View>
  );
};
