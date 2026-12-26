import React, { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

import { View } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import { RangeSide } from './RangeSide';
import { CalendarButton } from '../../DateField/components/CalendarButton';
import { anchorStyles, ICON_ROOM, ICON_SLOT, type FocusHandlers } from '../../DateField/components/DatePickerInput';
import { buildNativeInputStyle } from '../../DateField/components/WebDateInput';
import { PickerSurface } from '../../DatePicker/components/PickerSurface';
import { RangeCalendar } from '../../DatePicker/components/RangeCalendar';
import { lookInputBox, useSelectLookMetrics, type SelectLookMetrics } from '../../SelectControl/selectLook';
import { useDatePickerConfig } from '../../DatePicker/hooks/useDatePickerConfig';
import { useIsPhone } from '../../DatePicker/hooks/useIsPhone';
import { useReturnFocus } from '../../DatePicker/hooks/useReturnFocus';
import { useSubmitTyped } from '../../DatePicker/hooks/useSubmitTyped';
import { useTypedDate, type TypedDate } from '../../DatePicker/hooks/useTypedDate';
import { useFieldSizeMetrics } from '../../FieldLook/fieldLook';
import { datePattern } from '../../DatePicker/utils/datePattern';
import { typedEditBind } from '../../DatePicker/utils/typedEdit';
import { formatShort } from '../../DatePicker/utils/formatDate';
import { useThemedInput } from '../../useThemedInput/useThemedInput';
import { webFieldA11y } from '../../webFieldA11y/webFieldA11y';

import type { DateRangeValue } from '../../controls/controlTypes';
import type { FieldChildContext } from '../../Field/Field';

export interface WebDateRangeProps {
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  onSubmit?: () => void;
  fromLabel: string;
  toLabel: string;
  hint: string;
  testID: string;
  context: FieldChildContext;
  onTypedError: (message: string | undefined) => void;
}

const RANGE_PICKER_WIDTH = 690;
const GAP = 8;
const NO_BOUNDS = {};
const PLACEHOLDER_ROOM_CH = 1;
const SEGMENT: CSSProperties = { flex: 1, border: 'none', background: 'transparent', color: 'inherit', font: 'inherit', outline: 'none', paddingInlineStart: 0, paddingInlineEnd: 0, alignSelf: 'stretch', boxSizing: 'border-box' };
const ARROW: CSSProperties = { alignSelf: 'center' };

function phoneSegment(border: number, metrics: SelectLookMetrics | undefined): CSSProperties {
  const slop = metrics?.tapSlop;
  if (metrics === undefined || slop === undefined) return { minHeight: MIN_TOUCH_TARGET_PX, marginBlock: -border };
  return { minHeight: metrics.height + slop + slop, marginBlock: -(slop + border) };
}

function orNone(value: string): string | undefined {
  return value !== '' ? value : undefined;
}

/** One field holding both range ends, each typeable with its own error, plus a calendar with presets. */
export function WebDateRange({ value, onChange, onSubmit, fromLabel, toLabel, hint, testID, context, onTypedError }: WebDateRangeProps): React.ReactElement {
  const { labels, locale } = useDatePickerConfig();
  const placeholder = labels.datePlaceholder !== '' ? labels.datePlaceholder : datePattern(locale);
  const selectMetrics = useSelectLookMetrics();
  const fieldMetrics = useFieldSizeMetrics();
  const metrics = selectMetrics ?? fieldMetrics;
  const look = lookInputBox(metrics);
  const phone = useIsPhone();
  const { style, focusBind, hoverBind } = useThemedInput({ hasError: context.hasError, editable: true });
  const { paddingInline: fieldInset, ...boxStyle } = buildNativeInputStyle(style, look);
  const segmentStyle: CSSProperties = { ...SEGMENT, minWidth: `${placeholder.length + PLACEHOLDER_ROOM_CH}ch`, paddingBlock: boxStyle.paddingBlock, ...(phone ? phoneSegment(Number(boxStyle.borderWidth ?? 0), metrics) : {}) };
  const [open, setOpen] = useState(false);
  const [fromError, setFromError] = useState<string | undefined>(undefined);
  const [toError, setToError] = useState<string | undefined>(undefined);
  const anchorRef = useRef<View>(null);
  const fromRef = useRef<HTMLInputElement>(null);
  const latest = useRef(value);
  latest.current = value;
  const sent = useRef<DateRangeValue | null>(null);
  const send = (range: DateRangeValue): void => {
    sent.current = range;
    onChange(range);
  };
  const changeSide = (side: Partial<DateRangeValue>): void => {
    latest.current = { ...latest.current, ...side };
    send(latest.current);
  };
  const isOutsideRange = (): boolean => sent.current?.from !== value.from || sent.current.to !== value.to;
  const from = useTypedDate({ value: value.from, onChange: (next) => changeSide({ from: next }), bounds: { max: orNone(value.to) }, format: formatShort, onError: setFromError, areBoundsFromOutside: isOutsideRange, rangeMessage: labels.rangeOrder, editOnType: true });
  const to = useTypedDate({ value: value.to, onChange: (next) => changeSide({ to: next }), bounds: { min: orNone(value.from) }, format: formatShort, onError: setToError, areBoundsFromOutside: isOutsideRange, rangeMessage: labels.rangeOrder, editOnType: true });
  const submitTyped = useSubmitTyped({ settle: () => [from.settle(), to.settle()], value: `${value.from}/${value.to}`, onSubmit });
  const focus = focusBind as unknown as FocusHandlers;
  const webA11y = webFieldA11y({ describedById: context.describedById, hasError: context.hasError });

  useEffect(() => {
    if (isOutsideRange()) sent.current = null;
  });
  useEffect(() => onTypedError(fromError ?? toError), [fromError, toError, onTypedError]);

  const close = useCallback(() => setOpen(false), []);
  useReturnFocus(open, fromRef);
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      setOpen(true);
      return;
    }
    if (event.key !== 'Enter' || onSubmit === undefined) return;
    event.preventDefault();
    submitTyped();
  };
  const segment = (side: RangeSide, typed: TypedDate): React.ReactElement => {
    const edit = typedEditBind(typed);
    return (
      <input
        {...(webA11y as React.InputHTMLAttributes<HTMLInputElement>)}
        ref={side === RangeSide.From ? fromRef : undefined}
        aria-label={side === RangeSide.From ? fromLabel : toLabel}
        autoComplete="off"
        data-testid={`${testID}-${side}`}
        id={side === RangeSide.From ? context.controlId : undefined}
        placeholder={placeholder}
        style={side === RangeSide.From ? { ...segmentStyle, paddingInlineStart: fieldInset } : segmentStyle}
        title={hint}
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
        onCut={edit.onCut}
        onKeyDown={(event) => {
          edit.onEditKey(event);
          onKeyDown(event);
        }}
        onPaste={edit.onPaste}
      />
    );
  };

  return (
    <View ref={anchorRef} style={anchorStyles.wrap}>
      <div {...(hoverBind as React.HTMLAttributes<HTMLDivElement>)} style={{ ...boxStyle, display: 'flex', alignItems: 'stretch', gap: GAP, paddingBlock: 0, paddingInlineEnd: ICON_ROOM }}>
        {segment(RangeSide.From, from)}
        <span aria-hidden="true" style={ARROW}>→</span>
        {segment(RangeSide.To, to)}
      </div>
      <div style={ICON_SLOT}>
        <CalendarButton boxHeight={metrics?.height} disabled={false} hint={labels.openCalendarHint} label={labels.openCalendar} tapSlop={metrics?.tapSlop} testID={`${testID}-calendar`} onPress={() => setOpen((current) => !current)} />
      </div>
      {open ? (
        <PickerSurface anchorRef={anchorRef} label={labels.rangeDialog} minWidth={RANGE_PICKER_WIDTH} phone={phone} testID={`${testID}-picker`} onDismiss={close}>
          <RangeCalendar
            bounds={NO_BOUNDS}
            phone={phone}
            testID={`${testID}-picker`}
            value={value}
            onApply={(range) => {
              from.reset();
              to.reset();
              send(range);
              close();
            }}
            onCancel={close}
          />
        </PickerSurface>
      ) : null}
    </View>
  );
}
