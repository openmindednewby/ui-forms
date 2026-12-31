import React from 'react';

import { Field } from '../Field/Field';
import { ChipsBox } from './components/ChipsBox';

import type { MultiSelectFieldProps } from '../MultiSelectField/MultiSelectField';

/** The props of a `MultiSelectField`; `placeholder` is the text of the add button. */
export type MultiChipFieldProps = Omit<MultiSelectFieldProps, 'labelVariant'>;

/** A `MultiSelectField` without the box: each value a full-height chip that removes itself, then an add button. */
export const MultiChipField = ({ hint, error, ...boxProps }: MultiChipFieldProps): React.ReactElement => (
  <Field error={error} hint={hint} label={boxProps.label}>
    {(context) => <ChipsBox {...boxProps} context={context} />}
  </Field>
);
