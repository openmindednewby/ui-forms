import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useFocusRing } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { StepChipState } from './StepChipState';
import { resolveStepChipTone } from './stepChipTones';
import type { StepChipTones } from './stepChipTones';

const BADGE_PX = 28;
const BORDER_PX = 1.5;
const RING_PX = 2;
const GAP_PX = 8;
const PAD_START_PX = 6;
const PAD_END_PX = 14;
const LABEL_SIZE = 13;
const BADGE_SIZE = 12;
const MARK_SIZE = 16;
const DONE_GLYPH = '✓';
const TODO_GLYPH = '+';

const styles = StyleSheet.create({
  badge: { alignItems: 'center', borderRadius: BADGE_PX / 2, height: BADGE_PX, justifyContent: 'center', width: BADGE_PX },
  badgeText: { fontSize: BADGE_SIZE, fontWeight: '800' },
  chip: {
    alignItems: 'center',
    borderRadius: MIN_TOUCH_TARGET_PX / 2,
    borderWidth: BORDER_PX,
    flexDirection: 'row',
    gap: GAP_PX,
    minHeight: MIN_TOUCH_TARGET_PX,
    paddingLeft: PAD_START_PX,
    paddingRight: PAD_END_PX,
  },
  label: { fontSize: LABEL_SIZE, fontWeight: '700' },
  mark: { fontSize: MARK_SIZE, lineHeight: MARK_SIZE },
  ring: { borderRadius: MIN_TOUCH_TARGET_PX, borderWidth: RING_PX, padding: RING_PX },
  ringOff: { borderColor: 'transparent', borderRadius: MIN_TOUCH_TARGET_PX, borderWidth: RING_PX, padding: RING_PX },
  wrap: { flexShrink: 0 },
});

export interface StepChipProps {
  label: string;
  /** Badge text for to-do and current chips, usually the step number; done chips show a tick. */
  badge: string;
  state: StepChipState;
  onPress: () => void;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
  /** Colours per state; the theme's are used when absent. */
  tones?: StepChipTones;
  /** Optional slot after the label, e.g. a disclosure arrow. */
  trailing?: React.ReactNode;
  expanded?: boolean;
}

/** A 44 px step button: numbered outline to do, inverted with a ring when current, soft with a tick when done. */
export const StepChip = ({
  label,
  badge,
  state,
  onPress,
  accessibilityLabel,
  accessibilityHint,
  testID,
  tones,
  trailing,
  expanded,
}: StepChipProps): React.ReactElement => {
  const { theme } = useUi();
  const ring = useFocusRing();
  const tone = resolveStepChipTone(theme, state, tones);
  const current = state === StepChipState.Current;
  return (
    <View style={[styles.wrap, current ? [styles.ring, { borderColor: tone.fill }] : styles.ringOff]}>
      <Pressable
        accessibilityHint={accessibilityHint}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
        accessibilityState={{ checked: state === StepChipState.Done, expanded, selected: current }}
        style={[styles.chip, { backgroundColor: tone.fill, borderColor: tone.border }, ring.ringStyle]}
        testID={testID}
        onBlur={ring.onBlur}
        onFocus={ring.onFocus}
        onPress={onPress}
      >
        <View style={[styles.badge, { backgroundColor: tone.badgeFill }]}>
          <Text style={[styles.badgeText, { color: tone.badgeInk }]}>{state === StepChipState.Done ? DONE_GLYPH : badge}</Text>
        </View>
        <Text style={[styles.label, { color: tone.ink }]}>{label}</Text>
        {state === StepChipState.Todo ? <Text aria-hidden style={[styles.mark, { color: tone.ink }]}>{TODO_GLYPH}</Text> : null}
        {trailing}
      </Pressable>
    </View>
  );
};
