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
const CODE_FONT = 12;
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
  onToggle: (value: string) => void;
  testID: string;
}

/** One country in the multi-pick list: a check box, the flag, the name and a grey code; pressing it toggles the country. */
export function CountryOptionRow({ option, checked, highlighted, scrollTrigger, colors, hint, onToggle, testID }: CountryOptionRowProps): React.ReactElement {
  const keepRef = useKeepInView(highlighted ? scrollTrigger : undefined);
  return (
    <Pressable
      ref={highlighted ? keepRef : undefined}
      accessibilityHint={hint}
      accessibilityLabel={option.label}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, selected: highlighted }}
      style={[styles.row, highlighted ? { backgroundColor: colors.highlight } : null]}
      testID={testID}
      onPress={() => onToggle(option.value)}
    >
      <View style={[styles.box, { borderColor: checked ? colors.brand : colors.border, backgroundColor: checked ? colors.brand : undefined }]}>
        {checked ? <Text aria-hidden style={[styles.check, { color: colors.onBrand }]}>{CHECK_GLYPH}</Text> : null}
      </View>
      <CountryFlag code={option.value} />
      <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>{option.label}</Text>
      {option.detail === undefined ? null : <Text style={[styles.code, { color: colors.textSecondary }]}>{option.detail}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP, minHeight: MIN_TOUCH_TARGET_PX, paddingHorizontal: PAD_H, borderRadius: RADIUS },
  box: { width: BOX, height: BOX, borderWidth: 1, borderRadius: RADIUS, alignItems: 'center', justifyContent: 'center' },
  check: { fontSize: CODE_FONT, lineHeight: CODE_FONT },
  name: { flex: 1, fontSize: NAME_FONT },
  code: { fontSize: CODE_FONT },
});
