import React from 'react';

import { Platform } from 'react-native';

import { DatePickerInput } from './DatePickerInput';
import { WebDateInput } from './WebDateInput';
import { ThemedTextInput } from '../../ThemedTextInput/ThemedTextInput';
import { useSubmitTyped } from '../../DatePicker/hooks/useSubmitTyped';
import { useDraftDate } from '../hooks/useDraftDate';

import type { FieldChildContext } from '../../Field/Field';
import type { DateFieldProps } from '../types';

const IS_WEB = Platform.OS === 'web';
const DATE_TYPE = 'date';

interface TemporalInputProps {
  fieldProps: DateFieldProps;
  context: FieldChildContext;
  webInputType: string;
  onTypedError?: (message: string | undefined) => void;
}

/** The bare control: the shared date picker or a native date-time input on web, a text input off it. */
export function TemporalInput({ fieldProps, context, webInputType, onTypedError }: TemporalInputProps): React.ReactElement {
  if (IS_WEB && webInputType === DATE_TYPE) return <DatePickerInput context={context} fieldProps={fieldProps} onTypedError={onTypedError} />;
  if (IS_WEB) return <WebDateInput context={context} fieldProps={fieldProps} webInputType={webInputType} onTypedError={onTypedError} />;
  return <NativeDateInput context={context} fieldProps={fieldProps} webInputType={webInputType} onTypedError={onTypedError} />;
}

function NativeDateInput({ fieldProps, context, webInputType, onTypedError }: TemporalInputProps): React.ReactElement {
  const draft = useDraftDate({ fieldProps, withTime: webInputType !== DATE_TYPE, onError: onTypedError });
  const submit = useSubmitTyped({ settle: () => [draft.settle()], value: fieldProps.value, onSubmit: fieldProps.onSubmit });
  return (
    <ThemedTextInput
      accessibilityHint={fieldProps.accessibilityHint}
      accessibilityLabel={fieldProps.label}
      describedById={context.describedById}
      editable={fieldProps.disabled !== true}
      hasError={context.hasError}
      id={context.controlId}
      requiredField={fieldProps.required}
      testID={fieldProps.testID}
      value={draft.text}
      onBlur={() => { draft.settle(); }}
      onChangeText={(next) => draft.onText(next)}
      onSubmitEditing={submit}
    />
  );
}
