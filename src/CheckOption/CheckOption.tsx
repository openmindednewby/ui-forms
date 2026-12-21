import React from 'react';

import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useUi } from '@dloizides/ui-feedback';

import type { FormDensity } from '../ChoiceCards/FormDensity';
import { FormCheckbox, type CheckboxTextStyles } from '../FormCheckbox/FormCheckbox';

const ROW_PAD_PX = 6;
const COMPACT_ROW_PX = 44;
const COMPACT_HINT_PAD_PX = 6;
const COMPACT_LABEL_LINE_PX = 20.3;
const COMPACT_HINT_LINE_PX = 17.4;
const CARD_MIN_PX = 56;
const CARD_RADIUS_PX = 10;
const CARD_PAD_X_PX = 12;
const CARD_PAD_Y_PX = 5;
const CARD_BAR_PX = 3;
const ROOMY_PAD_Y_PX = 8;

const styles = StyleSheet.create({
  row: { marginBottom: 0, minHeight: MIN_TOUCH_TARGET_PX, paddingVertical: ROW_PAD_PX },
  compactRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: 0 },
  compactHintRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: COMPACT_HINT_PAD_PX },
  compactBareHintRow: { alignItems: 'center', marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: 0 },
  compactLabel: { lineHeight: COMPACT_LABEL_LINE_PX },
  compactHint: { lineHeight: COMPACT_HINT_LINE_PX, marginTop: 0 },
  card: { borderRadius: CARD_RADIUS_PX, borderWidth: 1, minHeight: CARD_MIN_PX, paddingHorizontal: CARD_PAD_X_PX, paddingVertical: CARD_PAD_Y_PX },
});

/** Card padding of 8 / 12 px for a bordered option (pass as `cardStyle`); the default card keeps 5 / 12 px. */
export const CHECK_CARD_ROOMY_PAD: ViewStyle = { paddingHorizontal: CARD_PAD_X_PX, paddingVertical: ROOMY_PAD_Y_PX };

const COMPACT_TEXT: CheckboxTextStyles = { label: styles.compactLabel, hint: styles.compactHint };

const rowStyle = (density: FormDensity, hasHint: boolean, hintPadding: boolean): typeof styles.row => {
  if (density === 'regular') return styles.row;
  if (!hasHint) return styles.compactRow;
  return hintPadding ? styles.compactHintRow : styles.compactBareHintRow;
};

interface CheckCardProps {
  checked: boolean;
  disabled: boolean;
  locked: boolean;
  style: StyleProp<ViewStyle>;
  testID: string;
  children: React.ReactNode;
}

interface CardEdgeInput {
  on: boolean;
  colors: { strong: string; bright: string; rest: string };
}

/** The edge of a bordered option card: a checked card gets a strong border and a 3 px bright bar inside its left edge. */
export const checkCardEdge = ({ on, colors }: CardEdgeInput): { borderColor: string; boxShadow?: string } =>
  on ? { borderColor: colors.strong, boxShadow: `inset ${CARD_BAR_PX}px 0 0 ${colors.bright}` } : { borderColor: colors.rest };

type Scale = Readonly<Record<string, string | undefined>>;

/** The bar colour of a checked card: the theme's bright accent, else the light primary step. */
export const checkCardBright = (palette: { primary: Scale; accent?: Scale }): string =>
  palette.accent?.['500'] ?? palette.primary['400'] ?? palette.primary['500'] ?? '';

/** The card ground: muted only while locked or disabled, so a checked card never looks locked. */
export const checkCardGround = ({ muted, grounds }: { muted: boolean; grounds: { card: string; muted: string } }): string =>
  muted ? grounds.muted : grounds.card;

const CheckCard = ({ checked, disabled, locked, style, testID, children }: CheckCardProps): React.ReactElement => {
  const { theme } = useUi();
  const colors = { strong: theme.palette.primary['700'] ?? theme.palette.primary['500'], bright: checkCardBright(theme.palette), rest: theme.colors.border };
  const ground = checkCardGround({ muted: disabled || locked, grounds: { card: theme.colors.surface, muted: theme.palette.surfaceMuted?.['500'] ?? theme.colors.background } });
  const edge = { backgroundColor: ground, ...checkCardEdge({ on: checked && (locked || !disabled), colors }) };
  return <View style={[styles.card, edge, style]} testID={testID}>{children}</View>;
};

export interface CheckOptionProps {
  label: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
  accessibilityHint: string;
  testID: string;
  /** Short line under the label, e.g. what the option costs. */
  hint?: string;
  disabled?: boolean;
  /** `compact`: a one-line row is exactly 44 px; with a hint, 20.3 / 17.4 px lines and 6 px padding make a 49.7 px row. Default `regular`. */
  density?: FormDensity;
  /** Compact with a hint only: `false` drops the padding and centres the lines in the 44 px floor. Default `true`. */
  hintPadding?: boolean;
  /** Draws the row in a bordered 56 px card; checked = strong edge plus a 3 px bright left bar; testID `<testID>-card`. */
  bordered?: boolean;
  /** Held on by another option: not pressable, drawn ticked at full contrast with the checked edge; a bordered card keeps the muted fill. */
  locked?: boolean;
  cardStyle?: StyleProp<ViewStyle>;
}

/** One option row in an OptionGroup: a touch-floor checkbox row with a label and an optional hint, no own margin. */
export const CheckOption = ({ label, checked, onToggle, accessibilityHint, testID, hint, disabled, density = 'regular', hintPadding = true, bordered = false, locked = false, cardStyle }: CheckOptionProps): React.ReactElement => {
  const hasHint = hint !== undefined && hint !== '';
  const row = (
    <FormCheckbox
      accessibilityHint={accessibilityHint}
      containerStyle={rowStyle(density, hasHint, hintPadding)}
      disabled={disabled}
      hint={hint}
      locked={locked}
      label={label}
      testID={testID}
      textStyles={density === 'compact' && hasHint ? COMPACT_TEXT : undefined}
      value={checked}
      onValueChange={onToggle}
    />
  );
  if (!bordered) return row;
  return <CheckCard checked={checked} disabled={disabled === true} locked={locked} style={cardStyle} testID={`${testID}-card`}>{row}</CheckCard>;
};
