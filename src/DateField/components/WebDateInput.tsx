import React, { useRef } from 'react';

import { StyleSheet, type TextStyle } from 'react-native';

import { ControlTapArea } from '../../ControlTapArea/ControlTapArea';
import { controlStyles } from '../../controls/controlStyles';
import { lookInputBox, useSelectLookMetrics } from '../../SelectControl/selectLook';
import { useThemedInput } from '../../useThemedInput/useThemedInput';
import { webFieldA11y } from '../../webFieldA11y/webFieldA11y';
import { useSubmitTyped } from '../../DatePicker/hooks/useSubmitTyped';
import { useDraftDate } from '../hooks/useDraftDate';

import type { FieldChildContext } from '../../Field/Field';
import type { DateFieldProps } from '../types';

const NATIVE_INPUT_BOX: React.CSSProperties = {
  borderStyle: 'solid',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
  width: '100%',
};

interface WebDateInputProps {
  fieldProps: DateFieldProps;
  context: FieldChildContext;
  webInputType: string;
  onTypedError?: (message: string | undefined) => void;
}

interface BlurHandler {
  onBlur?: (event: unknown) => void;
}

function isPartMissing(event: React.SyntheticEvent<HTMLInputElement>): boolean {
  return event.currentTarget.validity.badInput;
}

export function buildNativeInputStyle(themed: TextStyle, look?: TextStyle): React.CSSProperties {
  const { paddingHorizontal, paddingVertical, ...box } = StyleSheet.flatten([controlStyles.input, look]);
  return {
    ...box,
    ...themed,
    ...NATIVE_INPUT_BOX,
    paddingBlock: paddingVertical,
    paddingInline: paddingHorizontal,
  } as React.CSSProperties;
}

/** A real DOM input: react-native-web's `TextInput` discards a `type` prop, so it cannot open a calendar. */
export function WebDateInput({ fieldProps, context, webInputType, onTypedError }: WebDateInputProps): React.ReactElement {
  const { label, value, onSubmit, accessibilityHint, testID, required, disabled = false, min, max } = fieldProps;
  const inputRef = useRef<HTMLInputElement>(null);
  const clearLeftoverParts = (): void => {
    if (value === '' && inputRef.current !== null) inputRef.current.value = '';
  };
  const draft = useDraftDate({ fieldProps, withTime: true, onError: onTypedError, onDropped: clearLeftoverParts });
  const submitTyped = useSubmitTyped({ settle: () => [draft.settle(inputRef.current?.validity.badInput)], value, onSubmit });
  const { style, focusBind, hoverBind } = useThemedInput({ hasError: context.hasError, editable: !disabled });
  const metrics = useSelectLookMetrics();
  const look = lookInputBox(metrics);
  const webA11y = webFieldA11y({
    describedById: context.describedById,
    hasError: context.hasError,
    required,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => draft.onText(event.target.value, isPartMissing(event));

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    (focusBind as unknown as BlurHandler).onBlur?.(event);
    draft.settle(isPartMissing(event));
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (draft.text === '' && !isPartMissing(event)) draft.settle();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key !== 'Enter' || onSubmit === undefined) return;
    event.preventDefault();
    submitTyped();
  };

  return (
    <ControlTapArea slop={metrics?.tapSlop}>
    <input
      {...(webA11y as React.InputHTMLAttributes<HTMLInputElement>)}
      {...(hoverBind as React.InputHTMLAttributes<HTMLInputElement>)}
      {...(focusBind as unknown as React.InputHTMLAttributes<HTMLInputElement>)}
      ref={inputRef}
      aria-label={label}
      data-testid={testID}
      disabled={disabled}
      id={context.controlId}
      max={max}
      min={min}
      style={buildNativeInputStyle(style, look)}
      title={accessibilityHint}
      type={webInputType}
      value={draft.text}
      onBlur={handleBlur}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
    />
    </ControlTapArea>
  );
}
