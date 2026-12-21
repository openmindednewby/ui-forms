import React, { useCallback, useMemo, useState } from 'react';

import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import type { ControlOption } from '../controls/controlTypes';
import { controlStyles as s } from '../controls/controlStyles';
import { countryFieldOptions } from '../countries/countryOptions';
import { CountryFlag } from '../CountryFlag/CountryFlag';
import { SelectedChip } from '../MultiSelectField/components/SelectedChip';
import { CountryListLook } from './CountryListLook';
import { CountryOptionRow } from './components/CountryOptionRow';
import { SEARCH_ICON_ROOM, SearchIconFrame } from './components/SearchIconFrame';
import { useListHighlight } from './hooks/useListHighlight';
import { matchCountries, toggleValue } from './utils/matchCountries';

const GAP = 8;
const LIST_MAX_HEIGHT = 288;
const NOTE_FONT = 13;
const SPACED_SEARCH = 44;

export interface CountryMultiFieldLabels {
  searchPlaceholder: string;
  optionHint: string;
  removeLabel: (countryName: string) => string;
  removeHint: string;
  noMatches: string;
}

export interface CountryMultiFieldProps {
  values: readonly string[];
  onChange: (values: string[]) => void;
  accessibilityLabel: string;
  accessibilityHint: string;
  labels: CountryMultiFieldLabels;
  testID: string;
  options?: readonly ControlOption[];
  searchTestID?: string;
  optionTestID?: (code: string) => string;
  look?: CountryListLook;
  listMaxHeight?: number;
}

/** Picks several countries: chips with flags for the picked ones, a search box and a flagged check list; Arrow Down / Up move through the list and Enter toggles the highlighted country. */
export function CountryMultiField({ values, onChange, accessibilityLabel, accessibilityHint, labels, testID, options, searchTestID, optionTestID, look = CountryListLook.Standard, listMaxHeight = LIST_MAX_HEIGHT }: CountryMultiFieldProps): React.ReactElement {
  const { colors, palette } = useUi().theme;
  const spaced = look === CountryListLook.Spaced;
  const [query, setQuery] = useState('');
  const all = options ?? countryFieldOptions();
  const matches = useMemo(() => matchCountries(all, query), [all, query]);
  const nav = useListHighlight(matches.length, query);
  const chosen = useMemo(() => all.filter((option) => values.includes(option.value)), [all, values]);
  const toggle = useCallback((value: string) => onChange(toggleValue(values, value)), [onChange, values]);
  const highlighted = matches[nav.index];
  const submit = (): void => { if (highlighted !== undefined) toggle(highlighted.value); };
  const rowId = optionTestID ?? ((code: string): string => `${testID}-option-${code}`);
  const rowColors = { text: colors.text, textSecondary: colors.textSecondary, border: colors.border, brand: palette.primary['500'], onBrand: colors.surface, highlight: colors.surfaceElevated };
  const search = (
    <TextInput
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      autoCapitalize="none"
      autoComplete="off"
      autoCorrect={false}
      blurOnSubmit={false}
      placeholder={labels.searchPlaceholder}
      placeholderTextColor={colors.textSecondary}
      style={[s.input, spaced ? styles.searchSpaced : null, { borderColor: colors.border, backgroundColor: colors.surface, color: colors.text }]}
      testID={searchTestID ?? `${testID}-search`}
      value={query}
      onChangeText={setQuery}
      onKeyPress={nav.onKeyPress}
      onSubmitEditing={submit}
    />
  );
  return (
    <View style={styles.root} testID={testID}>
      {chosen.length > 0 ? (
        <View style={styles.chips} testID={`${testID}-chips`}>
          {chosen.map((option) => (
            <SelectedChip key={option.value} colors={{ text: colors.text, border: colors.border, surface: colors.surface }} leading={<CountryFlag code={option.value} />} option={option} removeHint={labels.removeHint} removeLabel={labels.removeLabel(option.label)} testID={`${testID}-chip-${option.value}`} onRemove={toggle} />
          ))}
        </View>
      ) : null}
      {spaced ? <SearchIconFrame color={colors.textSecondary} testID={`${testID}-search-icon`}>{search}</SearchIconFrame> : search}
      <ScrollView keyboardShouldPersistTaps="handled" style={[styles.list, { maxHeight: listMaxHeight }]} testID={`${testID}-options`}>
        {matches.length === 0 ? <Text style={[styles.note, { color: colors.textSecondary }]}>{labels.noMatches}</Text> : null}
        {matches.map((option, index) => (
          <CountryOptionRow key={option.value} checked={values.includes(option.value)} colors={rowColors} highlighted={index === nav.index} hint={labels.optionHint} option={option} spaced={spaced} scrollTrigger={nav.moved ? option.value : undefined} testID={rowId(option.value)} onToggle={toggle} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: GAP, flexShrink: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  list: { flexShrink: 1 },
  searchSpaced: { minHeight: SPACED_SEARCH, paddingLeft: SEARCH_ICON_ROOM },
  note: { fontSize: NOTE_FONT, padding: GAP },
});
