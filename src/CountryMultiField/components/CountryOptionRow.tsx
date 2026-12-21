import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import type { ControlOption } from '../../controls/controlTypes';
import { CountryFlag } from '../../CountryFlag/CountryFlag';
import { useKeepInView } from '../../useKeepInView/useKeepInView';

const BOX = 18;
const GAP = 10;
const PAD_H = 10;
const RADIUS = 4;
const NAME_FONT = 14;
const NAME_LINES = 2;
const CODE_FONT = 12;
const SPACED_BOX = 16;
const SPACED_EDGE = 1.5;
const SPACED_RADIUS = 8;
const CHECK_GLYPH = '✓';

export interface CountryRowColors {
  text: string;
  textSecondary: string;
  border: string;
  brand: string;
  onBrand: string;
  highlight: string;
}

export interface CountryOptionRowProps {
  option: ControlOption;
  checked: boolean;
  highlighted: boolean;
  scrollTrigger: string | undefined;
  colors: CountryRowColors;
  hint: string;
  spaced?: boolean;
  onToggle: (value: string) => void;
  testID: string;
}

/** One country in the multi-pick list: a check box, the flag, the name and a grey code; pressing it toggles the country. */
export function CountryOptionRow({ option, checked, highlighted, scrollTrigger, colors, hint, spaced = false, onToggle, testID }: CountryOptionRowProps): React.ReactElement {
  const keepRef = useKeepInView(highlighted ? scrollTrigger : undefined);
  const edge = spaced ? colors.textSecondary : colors.border;
  return (
    <Pressable
      ref={highlighted ? keepRef : undefined}
      accessibilityHint={hint}
      accessibilityLabel={option.label}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, selected: highlighted }}
      style={[styles.row, spaced ? styles.rowSpaced : null, highlighted ? { backgroundColor: colors.highlight } : null]}
      testID={testID}
      onPress={() => onToggle(option.value)}
    >
      <View style={[styles.box, spaced ? styles.boxSpaced : null, { borderColor: checked ? colors.brand : edge, backgroundColor: checked ? colors.brand : undefined }]}>
        {checked ? <Text aria-hidden style={[styles.check, { color: colors.onBrand }]}>{CHECK_GLYPH}</Text> : null}
      </View>
      <CountryFlag code={option.value} />
      <Text numberOfLines={NAME_LINES} style={[styles.name, { color: colors.text }]}>{option.label}</Text>
      {option.detail === undefined ? null : <Text style={[styles.code, { color: colors.textSecondary }]}>{option.detail}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP, minHeight: MIN_TOUCH_TARGET_PX, paddingHorizontal: PAD_H, borderRadius: RADIUS },
  rowSpaced: { borderRadius: SPACED_RADIUS },
  box: { width: BOX, height: BOX, borderWidth: 1, borderRadius: RADIUS, alignItems: 'center', justifyContent: 'center' },
  boxSpaced: { width: SPACED_BOX, height: SPACED_BOX, borderWidth: SPACED_EDGE, marginRight: GAP },
  check: { fontSize: CODE_FONT, lineHeight: CODE_FONT },
  name: { flex: 1, fontSize: NAME_FONT },
  code: { fontSize: CODE_FONT },
});
