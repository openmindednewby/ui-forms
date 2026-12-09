import React from 'react';

import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const BADGE_PX = 24;
const BADGE_SIZE = 12;
const TITLE_SIZE = 15;
const PAD_PX = 16;
const RADIUS_PX = 10;
const HEAD_GAP = 8;
const HEAD_BOTTOM = 12;

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS_PX, borderWidth: 1, padding: PAD_PX },
  head: { alignItems: 'center', flexDirection: 'row', gap: HEAD_GAP, marginBottom: HEAD_BOTTOM },
  badge: { alignItems: 'center', borderRadius: BADGE_PX / 2, height: BADGE_PX, justifyContent: 'center', width: BADGE_PX },
  badgeText: { fontSize: BADGE_SIZE, fontWeight: '700' },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
});

export interface NumberedSectionProps {
  step: number;
  title: string;
  children: React.ReactNode;
  testID: string;
  style?: StyleProp<ViewStyle>;
}

/** One numbered step of a form: a card with a round step number beside its title. */
export const NumberedSection = ({ step, title, children, testID, style }: NumberedSectionProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View accessibilityLabel={title} role="group" style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, style]} testID={testID}>
      <View style={styles.head}>
        <View style={[styles.badge, { backgroundColor: theme.palette.primary['500'] }]} testID={`${testID}-step`}>
          <Text style={[styles.badgeText, { color: theme.colors.surface }]}>{String(step)}</Text>
        </View>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
};
