import React, { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

import { View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ControlTapArea } from '../../ControlTapArea/ControlTapArea';
import { anchorStyles, SINGLE_PICKER_WIDTH } from '../../DateField/components/DatePickerInput';
import { buildNativeInputStyle } from '../../DateField/components/WebDateInput';
import { Glyph } from '../../DatePicker/components/Glyph';
import { GlyphName } from '../../DatePicker/components/GlyphName';
import { MonthCalendar } from '../../DatePicker/components/MonthCalendar';
import { PickerSurface } from '../../DatePicker/components/PickerSurface';
import { useDatePickerConfig } from '../../DatePicker/hooks/useDatePickerConfig';
import { useIsPhone } from '../../DatePicker/hooks/useIsPhone';
import { useReturnFocus } from '../../DatePicker/hooks/useReturnFocus';
import { formatMonthYear } from '../../DatePicker/utils/formatDate';
import { monthStart } from '../../DatePicker/utils/isoDate';
import { isUsableMonth } from '../../DatePicker/utils/isoMonth';
import { lookInputBox, useSelectLookMetrics } from '../../SelectControl/selectLook';
import { useThemedInput } from '../../useThemedInput/useThemedInput';
import { webFieldA11y } from '../../webFieldA11y/webFieldA11y';

import type { FieldChildContext } from '../../Field/Field';
import type { MonthFieldProps } from '../types';

export interface MonthInputProps {
  fieldProps: MonthFieldProps;
  context: FieldChildContext;
}

const GAP = 8;
const PHONE_GAP = 2;
const PHONE_PAD = 8;
const BOX: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'start' };
const TEXT: CSSProperties = { flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };
const OPEN_KEYS: readonly string[] = ['ArrowDown', 'ArrowUp'];

function monthText(value: string, locale: string | undefined): string {
  return isUsableMonth(value, {}) ? formatMonthYear(monthStart(value), locale) : value;
}

/** The web month box: a button that shows the month in words and opens the month grid, a sheet on a phone. */
export function MonthPickerInput({ fieldProps, context }: MonthInputProps): React.ReactElement {
  const { value, onChange, accessibilityHint, testID, placeholder = '', emptyChoice, min, max, disabled = false } = fieldProps;
  const { labels, locale } = useDatePickerConfig();
  const { colors, palette } = useUi().theme;
  const phone = useIsPhone();
  const metrics = useSelectLookMetrics();
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<View>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { style, focusBind, hoverBind } = useThemedInput({ hasError: context.hasError, editable: !disabled });
  const isEmpty = value === '';
  const close = useCallback(() => setOpen(false), []);
  useReturnFocus(open, buttonRef);
  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  const commit = (month: string): void => {
    onChange(month);
    close();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (disabled || !OPEN_KEYS.includes(event.key)) return;
    event.preventDefault();
    setOpen(true);
  };

  const isNarrow = phone && metrics === undefined;
  const boxStyle: CSSProperties = {
    ...buildNativeInputStyle(style, lookInputBox(metrics)),
    ...BOX,
    gap: isNarrow ? PHONE_GAP : GAP,
    ...(isNarrow ? { paddingInline: PHONE_PAD } : null),
    ...(disabled ? { backgroundColor: palette.primary['50'] ?? colors.surfaceElevated } : null),
    color: isEmpty ? colors.textSecondary : colors.text,
    cursor: disabled ? 'not-allowed' : 'pointer',
  };

  return (
    <View ref={anchorRef} style={anchorStyles.wrap} testID={`${testID}-anchor`}>
      <ControlTapArea slop={metrics?.tapSlop}>
        <button
          {...(webFieldA11y({ describedById: context.describedById, hasError: context.hasError }) as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          {...(hoverBind as unknown as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          {...(focusBind as unknown as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          ref={buttonRef}
          aria-expanded={open}
          aria-haspopup="dialog"
          data-testid={testID}
          disabled={disabled}
          id={context.controlId}
          role="combobox"
          style={boxStyle}
          title={accessibilityHint}
          type="button"
          onClick={() => setOpen((current) => !current)}
          onKeyDown={onKeyDown}
        >
          <span style={TEXT}>{isEmpty ? emptyChoice ?? placeholder : monthText(value, locale)}</span>
          <span data-testid={`${testID}-${disabled ? 'lock' : 'calendar'}`} style={{ display: 'flex', flexShrink: 0 }}>
            <Glyph color={disabled ? colors.text : colors.textSecondary} name={disabled ? GlyphName.Lock : GlyphName.Calendar} />
          </span>
        </button>
      </ControlTapArea>
      {open ? (
        <PickerSurface anchorRef={anchorRef} label={labels.monthDialog} minWidth={SINGLE_PICKER_WIDTH} phone={phone} testID={`${testID}-picker`} onDismiss={close}>
          <MonthCalendar bounds={{ min, max }} emptyChoice={emptyChoice} testID={`${testID}-picker`} value={value} onCommit={commit} />
        </PickerSurface>
      ) : null}
    </View>
  );
}
