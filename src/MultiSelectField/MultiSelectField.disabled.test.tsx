import { fireEvent, render, screen } from '@testing-library/react';

import { MultiSelectField } from './MultiSelectField';

const OPTIONS = [
  { label: 'Alpha', value: 'a' },
  { label: 'Beta', value: 'b' },
];

describe('MultiSelectField disabled', () => {
  it('when disabled, neither removes a chip nor opens the menu, and is dimmed', () => {
    const onChange = jest.fn();
    render(
      <MultiSelectField
        disabled
        accessibilityHint="Pick values"
        chipLabels={{ removeLabel: (label) => `Remove ${label}`, removeHint: 'Removes it' }}
        label="Tags"
        options={OPTIONS}
        placeholder="Add"
        testID="tags"
        values={['a']}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByTestId('tags-chip-a'));
    fireEvent.click(screen.getByTestId('tags-trigger'));

    expect(onChange).not.toHaveBeenCalled();
    expect(screen.queryByText('Beta')).toBeNull();
    expect(screen.getByTestId('tags-chip-a').getAttribute('aria-disabled')).toBe('true');
    expect(getComputedStyle(screen.getByTestId('tags-box')).opacity).toBe('0.5');
  });
});
