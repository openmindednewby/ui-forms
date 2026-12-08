import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const GAP_PX = 8;
const TOP_PAD_PX = 12;
const TITLE_SIZE = 13;

const styles = StyleSheet.create({
  group: { gap: GAP_PX },
  divided: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: TOP_PAD_PX },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
});

export interface OptionGroupProps {
  title: string;
  children: React.ReactNode;
  testID: string;
  /** Draws the rule above the group; set false on the first group of a form. */
  divided?: boolean;
}

/** A titled group of options with a rule above it; the group gap owns the rhythm between its options. */
export const OptionGroup = ({ title, children, testID, divided = true }: OptionGroupProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View
      accessibilityLabel={title}
      accessibilityRole="none"
      role="group"
      style={[styles.group, divided ? [styles.divided, { borderTopColor: theme.colors.border }] : null]}
      testID={testID}
    >
      <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]} testID={`${testID}-title`}>
        {title}
      </Text>
      {children}
    </View>
  );
};
