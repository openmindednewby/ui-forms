import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const HIT = 44;
const RADIUS = 12;
const GAP = 8;
const GLYPH_FONT = 22;
const TITLE_FONT = 16;
const STATUS_FONT = 13;
const OFF_OPACITY = 0.4;
const PREVIOUS_GLYPH = '‹';
const NEXT_GLYPH = '›';

const styles = StyleSheet.create({
  arrow: { alignItems: 'center', borderRadius: RADIUS, borderWidth: 1, height: HIT, justifyContent: 'center', width: HIT },
  glyph: { fontSize: GLYPH_FONT },
  middle: { alignItems: 'center', flex: 1, minWidth: 0 },
  off: { opacity: OFF_OPACITY },
  row: { alignItems: 'center', flexDirection: 'row', gap: GAP },
  status: { fontSize: STATUS_FONT, textAlign: 'center' },
  title: { fontSize: TITLE_FONT, fontWeight: '700', textAlign: 'center' },
});

export interface StepPagerLabels {
  previous: string;
  previousHint: string;
  next: string;
  nextHint: string;
  /** The heading, built from the 1-based place, the count and the step title. */
  position: (place: number, count: number, title: string) => string;
}

export interface StepPagerProps {
  index: number;
  count: number;
  title: string;
  status?: string;
  onStep: (index: number) => void;
  labels: StepPagerLabels;
  /** Row testID; parts are `${testID}-previous`, `-next`, `-title`, `-status`. */
  testID: string;
}

/** One step at a time: arrow, "n of N · title" heading with an optional status, arrow. */
export function StepPager({ index, count, title, status, onStep, labels, testID }: StepPagerProps): React.ReactElement {
  const { theme } = useUi();
  const atStart = index <= 0;
  const atEnd = index >= count - 1;
  const arrowLook = [styles.arrow, { borderColor: theme.colors.border }];
  const glyphLook = [styles.glyph, { color: theme.colors.text }];
  return (
    <View style={styles.row} testID={testID}>
      <Pressable accessibilityHint={labels.previousHint} accessibilityLabel={labels.previous} accessibilityRole="button" accessibilityState={{ disabled: atStart }} disabled={atStart} onPress={() => onStep(index - 1)} style={[arrowLook, atStart ? styles.off : null]} testID={`${testID}-previous`}>
        <Text style={glyphLook}>{PREVIOUS_GLYPH}</Text>
      </Pressable>
      <View style={styles.middle}>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]} testID={`${testID}-title`}>{labels.position(index + 1, count, title)}</Text>
        {status === undefined || status === '' ? null : <Text style={[styles.status, { color: theme.colors.textSecondary }]} testID={`${testID}-status`}>{status}</Text>}
      </View>
      <Pressable accessibilityHint={labels.nextHint} accessibilityLabel={labels.next} accessibilityRole="button" accessibilityState={{ disabled: atEnd }} disabled={atEnd} onPress={() => onStep(index + 1)} style={[arrowLook, atEnd ? styles.off : null]} testID={`${testID}-next`}>
        <Text style={glyphLook}>{NEXT_GLYPH}</Text>
      </Pressable>
    </View>
  );
}
