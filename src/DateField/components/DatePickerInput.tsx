import React, { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

import { StyleSheet, View } from 'react-native';

import { CalendarButton } from './CalendarButton';
import { buildNativeInputStyle } from './WebDateInput';
import { ControlTapArea } from '../../ControlTapArea/ControlTapArea';
import { PickerSurface } from '../../DatePicker/components/PickerSurface';
import { lookInputBox, useSelectLookMetrics } from '../../SelectControl/selectLook';
import { SingleCalendar } from '../../DatePicker/components/SingleCalendar';
import { useDatePickerConfig } from '../../DatePicker/hooks/useDatePickerConfig';
import { useIsPhone } from '../../DatePicker/hooks/useIsPhone';
import { useReturnFocus } from '../../DatePicker/hooks/useReturnFocus';
import { useSubmitTyped } from '../../DatePicker/hooks/useSubmitTyped';
import { useTypedDate } from '../../DatePicker/hooks/useTypedDate';
import { cappedFieldMinWidth } from '../../DatePicker/utils/fieldWidth';
import { displayFormatter } from '../../DatePicker/utils/DateDisplay';
import { datePattern } from '../../DatePicker/utils/datePattern';
import { typedEditBind } from '../../DatePicker/utils/typedEdit';
import { useThemedInput } from '../../useThemedInput/useThemedInput';
import { webFieldA11y } from '../../webFieldA11y/webFieldA11y';

import type { FieldChildContext } from '../../Field/Field';
import type { DateFieldProps } from '../types';

export interface DatePickerInputProps {
  fieldProps: DateFieldProps;
  context: FieldChildContext;
  onTypedError?: (message: string | undefined) => void;
}

export interface FocusHandlers {
  onFocus?: (event: unknown) => void;
  onBlur?: (event: unknown) => void;
}

export const SINGLE_PICKER_WIDTH = 340;
export const ICON_ROOM = 48;
export const ICON_SLOT: CSSProperties = { position: 'absolute', right: 2, top: 0, bottom: 0, display: 'flex', alignItems: 'stretch' };
export const anchorStyles = StyleSheet.create({ wrap: { position: 'relative', width: '100%' } });

/** A typeable date with a calendar button; the calendar opens as a sheet on a phone and a dropdown on desktop. */
export function DatePickerInput({ fieldProps, context, onTypedError }: DatePickerInputProps): React.ReactElement {
  const { label, value, onChange, onSubmit, accessibilityHint, testID, required, disabled = false, min, max, onIncompleteChange } = fieldProps;
  const { labels, display, locale } = useDatePickerConfig();
  const phone = useIsPhone();
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<View>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bounds = { min, max };
  const typed = useTypedDate({ value, onChange, bounds, format: displayFormatter(display), onError: onTypedError, onIncompleteChange, editOnType: true });
  const submitTyped = useSubmitTyped({ settle: () => [typed.settle()], value, onSubmit });
  const edit = typedEditBind(typed);
  const { style, focusBind, hoverBind } = useThemedInput({ hasError: context.hasError, editable: !disabled });
  const metrics = useSelectLookMetrics();
  const look = lookInputBox(metrics);
  const focus = focusBind as unknown as FocusHandlers;
  const webA11y = webFieldA11y({ describedById: context.describedById, hasError: context.hasError, required });

  const close = useCallback(() => setOpen(false), []);
  useReturnFocus(open, inputRef);
  const commit = (iso: string): void => {
    typed.reset();
    onChange(iso);
    close();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    edit.onEditKey(event);
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      setOpen(true);
      return;
    }
    if (event.key !== 'Enter' || onSubmit === undefined) return;
    event.preventDefault();
    submitTyped();
  };

  return (
    <View ref={anchorRef} style={[anchorStyles.wrap, { minWidth: cappedFieldMinWidth(typed.display, ICON_ROOM) }]} testID={`${testID}-anchor`}>
      <ControlTapArea slop={metrics?.tapSlop}>
      <input
        {...(webA11y as React.InputHTMLAttributes<HTMLInputElement>)}
        {...(hoverBind as React.InputHTMLAttributes<HTMLInputElement>)}
        ref={inputRef}
        aria-label={label}
        autoComplete="off"
        data-testid={testID}
        disabled={disabled}
        id={context.controlId}
        placeholder={labels.datePlaceholder !== '' ? labels.datePlaceholder : datePattern(locale)}
        style={{ ...buildNativeInputStyle(style, look), paddingInlineEnd: ICON_ROOM }}
        title={accessibilityHint}
        type="text"
        value={typed.display}
        onBlur={(event) => {
          focus.onBlur?.(event);
          typed.onBlur();
        }}
        onChange={(event) => typed.onText(event.target.value)}
        onFocus={(event) => {
          focus.onFocus?.(event);
          typed.onFocus();
        }}
        onKeyDown={onKeyDown}
        onCut={edit.onCut}
        onPaste={edit.onPaste}
      />
      </ControlTapArea>
      <div style={ICON_SLOT}>
        <CalendarButton boxHeight={metrics?.height} tapSlop={metrics?.tapSlop} disabled={disabled} hint={labels.openCalendarHint} label={labels.openCalendar} testID={`${testID}-calendar`} onPress={() => setOpen((current) => !current)} />
      </div>
      {open ? (
        <PickerSurface anchorRef={anchorRef} label={labels.dialog} minWidth={SINGLE_PICKER_WIDTH} phone={phone} testID={`${testID}-picker`} onDismiss={close}>
          <SingleCalendar bounds={bounds} testID={`${testID}-picker`} value={value} onCommit={commit} />
        </PickerSurface>
      ) : null}
    </View>
  );
}
