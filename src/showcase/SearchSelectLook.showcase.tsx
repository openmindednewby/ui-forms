import React from 'react';

import { View } from 'react-native';

import { CONTROL_GAP_PX } from '@dloizides/design-tokens';

import { SearchSelect } from '../SearchSelect/SearchSelect';
import { SelectControl } from '../SelectControl/SelectControl';
import { SelectLookProvider } from '../SelectControl/selectLook';

const OPTIONS = [{ label: 'showcase.select.passed', value: 'passed' }, { label: 'showcase.select.failed', value: 'failed' }];
const text = (key: string): string => `showcase.searchSelect.${key}`;
const LABELS = { placeholder: text('placeholder'), search: text('search'), searchHint: text('searchHint'), recent: text('recent'), all: text('all'), empty: text('empty'), optionHint: text('optionHint'), close: text('close'), closeHint: text('closeHint') };
const noop = (): void => undefined;

/** Showcase story: a searchable select beside a plain one under the field look, both at the shared control height. */
export const SearchSelectLookShowcase = (): React.ReactElement => (
  <SelectLookProvider look="field">
    <View style={{ gap: CONTROL_GAP_PX }} testID="search-select-look">
      <SearchSelect accessibilityHint={text('hint')} accessibilityLabel={text('label')} labels={LABELS} options={OPTIONS} testID="search-select-look-search" value="passed" onChange={noop} />
      <SelectControl accessibilityLabel={text('plain')} options={OPTIONS} testID="search-select-look-plain" value="passed" onChange={noop} />
    </View>
  </SelectLookProvider>
);
