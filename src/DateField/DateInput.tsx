import React, { useState } from 'react';

import { Text } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { TemporalInput } from './components/TemporalInput';
import { joinDescribedBy, useFieldErrorId } from '../Field/Field';
import { fieldErrorInk } from '../fieldErrorInk/fieldErrorInk';

import type { DateInputProps } from './types';

const ERROR_FONT_SIZE = 12;

/** A calendar date control with no label row, for a `Field` render-prop child whose caller owns the label. */
export function DateInput({ fieldProps, context, onTypedError }: DateInputProps): React.ReactElement {
  const { theme } = useUi();
  const errorId = useFieldErrorId();
  const [typedError, setTypedError] = useState<string | undefined>(undefined);
  const report = (message: string | undefined): void => {
    setTypedError(message);
    onTypedError?.(message);
  };
  const drawn = onTypedError === undefined ? typedError : undefined;
  const ownContext = {
    ...context,
    describedById: joinDescribedBy(context.describedById, drawn === undefined ? undefined : errorId),
    hasError: context.hasError || typedError !== undefined,
  };
  return (
    <>
      <TemporalInput context={ownContext} fieldProps={fieldProps} webInputType="date" onTypedError={report} />
      {drawn === undefined ? null : (
        <Text nativeID={errorId} role="alert" style={{ color: fieldErrorInk(theme), fontSize: ERROR_FONT_SIZE, fontWeight: '600' }}>
          {drawn}
        </Text>
      )}
    </>
  );
}
