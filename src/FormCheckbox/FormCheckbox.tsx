/**
 * Reusable, native-safe checkbox — a themed `Pressable` (works on RN-web AND native, where RN has
 * no built-in checkbox). A small rounded square that fills with the brand colour and shows a check
 * glyph when on, with a label and an optional hint. Mirrors `FormSwitch`'s prop shape so it is a
 * drop-in replacement for the boolean toggles v1 renders as checkboxes.
 */
import React from 'react';

import { Platform, StyleSheet, View, Text, Pressable, type TextStyle, type ViewStyle } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { useUi } from '@dloizides/ui-feedback';

import { useFieldIds } from '../Field/Field';
import { useIsGapOwned } from '../FormGrid/formGridContext';

import { checkboxBoxColors, checkboxTickColor } from './checkboxColors';
import { CHECKBOX_TEXT_COLUMN, useCheckboxLookBox, useCheckboxLookTick } from './checkboxLook';

/**
 * Web-only keydown prop react-native-web's `Pressable` forwards but RN's types omit. A
 * `role="checkbox"` Pressable renders a `<div>` (not a native `<button>`), so — unlike a
 * button-role Pressable — it gets NO free Enter/Space activation. We add it explicitly so the
 * checkbox is keyboard-operable (WCAG 2.1.1). `preventDefault()` stops Space from scrolling.
 */
interface WebKeyboardProps {
  onKeyDown?: (event: { key?: string; preventDefault?: () => void }) => void;
}

const ACTIVATION_KEYS = ['Enter', ' ', 'Spacebar'];

const HINT_FONT_SIZE = 12;
const BOX_SIZE = 20;
const BOX_RADIUS = 5;
const TICK_WIDTH = 6;
const TICK_HEIGHT = 10;
const TICK_STROKE = 2;
const TICK_LIFT = -2;
const DISABLED_OPACITY = 0.5;
const FOCUS_RING_WIDTH = 2;
const FOCUS_RING_GAP = 2;
const WEB_NO_DEFAULT_OUTLINE = { outlineStyle: 'none' } as unknown as ViewStyle;
const FOCUS_RING_INSET = -(FOCUS_RING_WIDTH + FOCUS_RING_GAP + FOCUS_RING_WIDTH);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
    // The whole row is the Pressable, so the row IS the hit box: on RN-web `hitSlop` is inert and a
    // one-line label measured 36px tall (SHOWCASE-1). The 20px visual box keeps its size inside.
    minHeight: MIN_TOUCH_TARGET_PX,
    maxWidth: '100%',
  },
  /** With no hint the row is a single line, so centre it vertically inside the floor. */
  centered: {
    alignItems: 'center',
  },
  gapOwned: {
    marginBottom: 0,
  },
  boxOnly: {
    minWidth: MIN_TOUCH_TARGET_PX,
    justifyContent: 'center',
    marginBottom: 0,
  },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: BOX_RADIUS,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    // Nudge the box to sit on the label's first text line.
    marginTop: 1,
  },
  focusRing: {
    position: 'absolute',
    top: FOCUS_RING_INSET,
    left: FOCUS_RING_INSET,
    right: FOCUS_RING_INSET,
    bottom: FOCUS_RING_INSET,
    borderWidth: FOCUS_RING_WIDTH,
    borderRadius: BOX_RADIUS - FOCUS_RING_INSET,
  },
  tick: {
    width: TICK_WIDTH,
    height: TICK_HEIGHT,
    marginTop: TICK_LIFT,
    borderRightWidth: TICK_STROKE,
    borderBottomWidth: TICK_STROKE,
    transform: [{ rotate: '45deg' }],
  },
  textColumn: CHECKBOX_TEXT_COLUMN,
  label: {
    fontWeight: '600',
  },
  hint: {
    fontSize: HINT_FONT_SIZE,
    marginTop: 2,
  },
});

export interface FormCheckboxProps {
  label: string;
  value: boolean;
  /** Primary change handler (mirrors `FormSwitch`). `onChange` is accepted as an alias. */
  onValueChange?: (value: boolean) => void;
  /** Alias for `onValueChange` so either name works as a drop-in. */
  onChange?: (value: boolean) => void;
  /** Optional secondary description shown under the label. `description` is accepted as an alias. */
  hint?: string;
  description?: string;
  disabled?: boolean;
  /** Held on by another choice: not pressable, but drawn at full contrast. */
  locked?: boolean;
  containerStyle?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  labelHidden?: boolean;
  /** Opt-in text overrides for the label and the hint line, e.g. a denser line height. */
  textStyles?: CheckboxTextStyles;
}

export interface CheckboxTextStyles {
  label?: TextStyle;
  hint?: TextStyle;
}

export const FormCheckbox = ({
  label,
  value,
  onValueChange,
  onChange,
  hint,
  description,
  disabled = false,
  locked = false,
  containerStyle,
  testID = 'form-checkbox',
  accessibilityLabel,
  accessibilityHint,
  labelHidden = false,
  textStyles,
}: FormCheckboxProps): React.ReactElement => {
  const lookBox = useCheckboxLookBox();
  const lookTick = useCheckboxLookTick();
  const { theme } = useUi();
  const { colors, palette } = theme;
  const brand = palette.primary['500'];
  const hintText = typeof hint === 'string' && hint !== '' ? hint : description;
  const hasHint = typeof hintText === 'string' && hintText !== '';
  const { hintId } = useFieldIds();
  const gapOwned = useIsGapOwned();

  const [focused, setFocused] = React.useState(false);
  const inert = disabled || locked;

  const themeStyles = React.useMemo(() => {
    const boxOn: ViewStyle = checkboxBoxColors(colors, brand, true);
    const boxOff: ViewStyle = checkboxBoxColors(colors, brand, false);
    const ring: ViewStyle = { borderColor: brand };
    const tick: ViewStyle = { borderColor: checkboxTickColor(brand) };
    const labelStyle: TextStyle = { color: colors.text };
    const hintStyle: TextStyle = { color: colors.textSecondary };
    return { boxOn, boxOff, ring, tick, label: labelStyle, hint: hintStyle };
  }, [brand, colors]);

  const toggle = (): void => {
    const next = !value;
    if (onValueChange) onValueChange(next);
    if (onChange) onChange(next);
  };

  const handleKeyDown = (event: { key?: string; preventDefault?: () => void }): void => {
    if (inert) return;
    const key = event.key ?? '';
    if (!ACTIVATION_KEYS.includes(key)) return;
    if (typeof event.preventDefault === 'function') event.preventDefault();
    toggle();
  };

  const keyboardProps: WebKeyboardProps = Platform.OS === 'web' ? { onKeyDown: handleKeyDown } : {};

  return (
    <Pressable
      accessibilityHint={accessibilityHint ?? label}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value, disabled: inert }}
      // RN-web maps this to the ARIA `role="checkbox"` + `aria-checked` a screen reader announces.
      aria-checked={value}
      aria-describedby={hasHint ? hintId : undefined}
      disabled={inert}
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
      onPress={toggle}
      role="checkbox"
      style={[
        styles.container,
        hasHint ? null : styles.centered,
        gapOwned ? styles.gapOwned : null,
        labelHidden ? styles.boxOnly : null,
        containerStyle,
        disabled ? { opacity: DISABLED_OPACITY } : null,
        Platform.OS === 'web' ? WEB_NO_DEFAULT_OUTLINE : null,
      ]}
      testID={testID}
      {...keyboardProps}
    >
      <View style={[styles.box, lookBox, value ? themeStyles.boxOn : themeStyles.boxOff]} testID={`${testID}-box`}>
        {focused ? (
          <View pointerEvents="none" style={[styles.focusRing, themeStyles.ring]} testID={`${testID}-focus-ring`} />
        ) : null}
        {value ? (
          <View accessibilityElementsHidden pointerEvents="none" style={[styles.tick, lookTick, themeStyles.tick]} testID={`${testID}-tick`} />
        ) : null}
      </View>
      {labelHidden ? null : (
        <View style={styles.textColumn}>
          <Text style={[styles.label, textStyles?.label, themeStyles.label]}>{label}</Text>
          {hasHint ? <Text nativeID={hintId} style={[styles.hint, textStyles?.hint, themeStyles.hint]}>{hintText}</Text> : null}
        </View>
      )}
    </Pressable>
  );
};

export default FormCheckbox;
