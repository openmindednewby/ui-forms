import { render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { DependencyNote } from './DependencyNote';

describe('DependencyNote', () => {
  it('with text, exposes it as a note', () => {
    render(<DependencyNote testID="dn" text="Comes with ID document" />);

    const note = screen.getByTestId('dn');

    expect(note.getAttribute('role')).toBe('note');
    expect(note.textContent).toContain('Comes with ID document');
  });

  it('with an icon slot, draws the given icon instead of the default mark', () => {
    render(<DependencyNote icon={<Text testID="dn-custom">i</Text>} testID="dn-icon-slot" text="Needs a face photo" />);

    const icon = screen.getByTestId('dn-icon-slot-icon');

    expect(icon.contains(screen.getByTestId('dn-custom'))).toBe(true);
  });

  it('by default, hides the leading mark from assistive tech', () => {
    render(<DependencyNote testID="dn-hidden" text="Needs a face photo" />);

    const icon = screen.getByTestId('dn-hidden-icon');

    expect(icon.getAttribute('aria-hidden')).toBe('true');
  });
});
