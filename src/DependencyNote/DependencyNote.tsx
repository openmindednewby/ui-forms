import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const GAP_PX = 8;
const PAD_V_PX = 10;
const PAD_H_PX = 12;
const RADIUS_PX = 8;
const TEXT_SIZE = 13;
const LINE_HEIGHT = 19;
const DEFAULT_MARK = '↳';

const styles = StyleSheet.create({
  mark: { fontSize: TEXT_SIZE, fontWeight: '700', lineHeight: LINE_HEIGHT },
  note: {
    alignItems: 'flex-start',
    borderRadius: RADIUS_PX,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: GAP_PX,
    paddingHorizontal: PAD_H_PX,
    paddingVertical: PAD_V_PX,
  },
  text: { flex: 1, fontSize: TEXT_SIZE, lineHeight: LINE_HEIGHT },
});

export interface DependencyNoteProps {
  text: string;
  testID: string;
  /** Leading icon slot; a primary-coloured arrow mark when absent. */
  icon?: React.ReactNode;
}

/** A quiet note saying what an option depends on or comes with: icon, then wrapping text. */
export const DependencyNote = ({ text, testID, icon }: DependencyNoteProps): React.ReactElement => {
  const { theme } = useUi();
  const markColor = theme.palette.primary['700'] ?? theme.palette.primary['500'];
  return (
    <View
      role="note"
      style={[styles.note, { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }]}
      testID={testID}
    >
      <View aria-hidden testID={`${testID}-icon`}>
        {icon ?? <Text style={[styles.mark, { color: markColor }]}>{DEFAULT_MARK}</Text>}
      </View>
      <Text style={[styles.text, { color: theme.colors.text }]}>{text}</Text>
    </View>
  );
};
