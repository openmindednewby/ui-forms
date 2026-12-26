import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';
import { SvgIcon } from '@dloizides/ui-icons';

import type { StepperProgressState } from '../stepperModel';
import { resolveStepMarkTone, resolveStepSignFill } from './stepMarkTone';

const EDGE_WIDTH = 2;
const TICK_RATIO = 0.55;
const NUMBER_RATIO = 0.46;
const SIGN_SIZE = 14;
const SIGN_FONT_SIZE = 10;
const SIGN_OFFSET = -6;

const SIGNS: Partial<Record<StepperProgressState, string>> = { skipped: '»', disabled: '–', late: '!' };

const styles = StyleSheet.create({
  dashed: { borderStyle: 'dashed' },
  mark: { alignItems: 'center', borderWidth: EDGE_WIDTH, flexShrink: 0, justifyContent: 'center' },
  number: { fontVariant: ['tabular-nums'], fontWeight: '700' },
  sign: {
    alignItems: 'center',
    borderRadius: SIGN_SIZE / 2,
    height: SIGN_SIZE,
    justifyContent: 'center',
    position: 'absolute',
    right: SIGN_OFFSET,
    top: SIGN_OFFSET,
    width: SIGN_SIZE,
  },
  signText: { fontSize: SIGN_FONT_SIZE, fontWeight: '800', lineHeight: SIGN_SIZE },
});

export interface StepMarkProps {
  number: number;
  state: StepperProgressState;
  size: number;
  filled?: boolean;
}

export const StepMark = ({ number, state, size, filled = false }: StepMarkProps): React.ReactElement => {
  const { theme } = useUi();
  const tone = resolveStepMarkTone(theme, state, filled);
  const sign = SIGNS[state];
  const box = { backgroundColor: tone.fill, borderColor: tone.edge, borderRadius: size / 2, height: size, width: size };
  return (
    <View aria-hidden style={[styles.mark, box, state === 'skipped' && !filled ? styles.dashed : undefined]}>
      {state === 'done' ? (
        <SvgIcon color={tone.ink} name="check" size={size * TICK_RATIO} />
      ) : (
        <Text style={[styles.number, { color: tone.ink, fontSize: size * NUMBER_RATIO }]}>{number}</Text>
      )}
      {sign === undefined ? null : (
        <View style={[styles.sign, { backgroundColor: resolveStepSignFill(theme, state) }]}>
          <Text style={[styles.signText, { color: theme.colors.surface }]}>{sign}</Text>
        </View>
      )}
    </View>
  );
};
