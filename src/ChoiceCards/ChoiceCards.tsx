import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const GAP_PX = 10;
const MIN_HEIGHT_PX = 88;
const PAD_PX = 12;
const RADIUS_PX = 10;
const TITLE_SIZE = 15;
const LINE_SIZE = 12;
const SELECTED_BORDER = 2;
const ICON_GAP = 8;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP_PX },
  card: { borderRadius: RADIUS_PX, borderWidth: 1, flexBasis: 0, flexGrow: 1, gap: 4, minHeight: MIN_HEIGHT_PX, minWidth: 0, padding: PAD_PX },
  head: { alignItems: 'center', flexDirection: 'row', gap: ICON_GAP },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
  line: { fontSize: LINE_SIZE },
});

export interface ChoiceCardOption<T extends string> {
  value: T;
  title: string;
  line: string;
  accessibilityHint: string;
  icon?: React.ReactNode;
  /** Dashed edge in the given colour: marks a choice that is not the real path. */
  cautionColor?: string;
}

export interface ChoiceCardsProps<T extends string> {
  options: ReadonlyArray<ChoiceCardOption<T>>;
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
  testID: string;
}

export interface ChoiceCardsGroupA11y {
  accessibilityLabel: string;
  accessibilityHint?: string;
  accessibilityRole: 'radiogroup';
}

/** The accessibility props of the card group; the hint is set only when given. */
export const choiceCardsGroupA11y = (accessibilityLabel: string, accessibilityHint?: string): ChoiceCardsGroupA11y =>
  accessibilityHint === undefined ? { accessibilityLabel, accessibilityRole: 'radiogroup' } : { accessibilityLabel, accessibilityHint, accessibilityRole: 'radiogroup' };

/** A radio group drawn as cards side by side: icon, title and one line each, the chosen card outlined strong. */
export const ChoiceCards = <T extends string>({ options, value, onChange, accessibilityLabel, accessibilityHint, testID }: ChoiceCardsProps<T>): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View {...choiceCardsGroupA11y(accessibilityLabel, accessibilityHint)} style={styles.row} testID={testID}>
      {options.map((option) => {
        const on = option.value === value;
        const edge = on ? { borderColor: theme.palette.primary['500'], borderWidth: SELECTED_BORDER, padding: PAD_PX - 1 } : { borderColor: option.cautionColor ?? theme.colors.border };
        const dashed = option.cautionColor === undefined ? null : { borderStyle: 'dashed' as const };
        const ink = { color: option.cautionColor ?? theme.colors.text };
        return (
          <Pressable
            key={option.value}
            accessibilityHint={option.accessibilityHint}
            accessibilityLabel={option.title}
            accessibilityRole="radio"
            aria-checked={on}
            style={[styles.card, { backgroundColor: theme.colors.surface }, edge, dashed]}
            testID={`${testID}-${option.value}`}
            onPress={() => onChange(option.value)}
          >
            <View style={styles.head}>
              {option.icon}
              <Text style={[styles.title, ink]}>{option.title}</Text>
            </View>
            <Text style={[styles.line, { color: theme.colors.textSecondary }]}>{option.line}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};
