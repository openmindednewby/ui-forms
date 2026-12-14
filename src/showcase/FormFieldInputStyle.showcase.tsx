import React from 'react';

import { FormField } from '../FormField/FormField';

const BOX = { height: 44.3, minHeight: 44, paddingVertical: 11, paddingHorizontal: 10, borderRadius: 6 };

/** Showcase story: a label-hidden search FormField drawn as a 44 px box with 11/10 padding and a 6 px radius. */
export const FormFieldInputStyleShowcase = (): React.ReactElement => (
  <FormField labelHidden inputStyle={BOX} label="showcase.formField.search" placeholder="showcase.formField.search" testID="showcase-form-field-input-style" value="" />
);
