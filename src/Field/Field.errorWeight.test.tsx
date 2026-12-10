import { render, screen } from '@testing-library/react';

import { FormField } from '../FormField/FormField';

describe('FormField error line', () => {
  it('with an error, draws the message in semibold', () => {
    render(<FormField error="Enter an applicant reference" label="Applicant reference" testID="ref" value="" onChangeText={jest.fn()} />);

    const line = screen.getByText('Enter an applicant reference');

    expect(getComputedStyle(line).fontWeight).toBe('600');
  });
});
