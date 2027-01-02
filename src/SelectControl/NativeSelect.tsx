import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ControlTapArea } from '../ControlTapArea/ControlTapArea';
import { controlStyles as s } from '../controls/controlStyles';
import { controlBorderOf } from '@dloizides/design-tokens';

import { fieldErrorInk } from '../fieldErrorInk/fieldErrorInk';
import { webFieldA11y } from '../webFieldA11y/webFieldA11y';

import type { SelectControlProps } from './SelectControl';
import { chevronDataUri, selectThemeInk, useSelectLookMetrics, type SelectLookMetrics } from './selectLook';
import { useSelectValidation } from './selectValidation';

const NATIVE_SELECT_BOX: React.CSSProperties = {
  borderStyle: 'solid',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
  width: '100%',
};

const FIT_SELECT_BOX: React.CSSProperties = { width: 'auto', maxWidth: 'none' };

const ONE_LINE_BOX: React.CSSProperties = { maxWidth: '100%', minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };

const CHEVRON_INSET = 10;
const DISABLED_OPACITY = 0.5;

interface NativeSelectColors {
  border: string;
  background: string;
  text: string;
  chevron: string;
}

const fitStyles = StyleSheet.create({
  anchor: { alignSelf: 'flex-start', flexShrink: 0 },
  oneLine: { maxWidth: '100%', minWidth: 0, flexShrink: 1 },
});

/** The `<select>` box: full width, or sized to its longest option when `fit`. */
export function nativeSelectBox(fit: boolean): React.CSSProperties {
  return fit ? { ...NATIVE_SELECT_BOX, ...FIT_SELECT_BOX } : NATIVE_SELECT_BOX;
}

function lookSelectStyle(fit: boolean, m: SelectLookMetrics, colors: NativeSelectColors): React.CSSProperties {
  return {
    ...nativeSelectBox(fit),
    ...ONE_LINE_BOX,
    height: m.height,
    borderWidth: 1,
    borderRadius: m.borderRadius,
    fontSize: m.fontSize,
    fontWeight: m.textWeight,
    paddingBlock: m.paddingVertical,
    paddingInlineStart: m.paddingHorizontal,
    paddingInlineEnd: m.chevronRoom,
    borderColor: m.borderColor ?? colors.border,
    backgroundColor: m.backgroundColor ?? colors.background,
    color: m.textColor ?? colors.text,
    appearance: 'none',
    backgroundImage: chevronDataUri(m.textColor ?? colors.chevron),
    backgroundRepeat: 'no-repeat',
    backgroundPosition: `right ${String(CHEVRON_INSET)}px center`,
    backgroundSize: '16px 16px',
  } as React.CSSProperties;
}

function nativeSelectStyle(fit: boolean, borderColor: string, backgroundColor: string, color: string): React.CSSProperties {
  const trigger = StyleSheet.flatten(s.selectTrigger);
  const text = StyleSheet.flatten(s.selectTriggerText);
  return {
    ...nativeSelectBox(fit),
    minHeight: trigger.minHeight,
    borderWidth: trigger.borderWidth,
    borderRadius: trigger.borderRadius,
    fontSize: text.fontSize,
    paddingBlock: trigger.paddingVertical,
    paddingInline: trigger.paddingHorizontal,
    borderColor,
    backgroundColor,
    color,
  } as React.CSSProperties;
}

/** The web `SelectControl` as a real DOM `<select>`, so browsers and test drivers can pick an option natively. */
export function NativeSelect({
  options,
  value,
  onChange,
  placeholder = '',
  accessibilityLabel,
  accessibilityHint,
  labelledById,
  style,
  testID,
  native,
  disabled = false,
}: SelectControlProps): React.ReactElement {
  const { theme } = useUi();
  const { colors } = theme;
  const hasMatch = options.some((o) => o.value === value);
  const textColor = hasMatch ? colors.text : colors.textSecondary;
  const fit = native === 'fit';
  const metrics = useSelectLookMetrics();
  const { hasError, describedById } = useSelectValidation();
  const lookStyle = metrics === undefined
    ? nativeSelectStyle(fit, controlBorderOf(theme), colors.surfaceElevated, textColor)
    : lookSelectStyle(fit, metrics, { border: controlBorderOf(theme), text: textColor, ...selectThemeInk(metrics, colors) });

  const selectStyle = hasError ? { ...lookStyle, borderColor: fieldErrorInk(theme) } : lookStyle;

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>): void => onChange(event.target.value);

  return (
    <View style={[s.anchor, fit ? fitStyles.anchor : undefined, metrics === undefined ? undefined : fitStyles.oneLine, style]}>
      <ControlTapArea slop={metrics?.tapSlop}>
      <select
        {...webFieldA11y({ describedById, hasError })}
        aria-label={accessibilityLabel}
        aria-labelledby={labelledById}
        aria-disabled={disabled}
        data-testid={testID}
        disabled={disabled}
        style={disabled ? { ...selectStyle, opacity: DISABLED_OPACITY } : selectStyle}
        title={accessibilityHint}
        value={value}
        onChange={handleChange}
      >
        {hasMatch ? null : <option disabled value={value}>{placeholder}</option>}
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      </ControlTapArea>
    </View>
  );
}
