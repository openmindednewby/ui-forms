import { render, screen } from '@testing-library/react';

import { ChoiceCards, type ChoiceCardOption } from './ChoiceCards';

const OPTIONS: ReadonlyArray<ChoiceCardOption<'link' | 'upload'>> = [
  { value: 'link', title: 'Send a link', line: 'The applicant uploads.', accessibilityHint: 'Sends a link' },
  { value: 'upload', title: 'Upload', line: 'You upload the files.', accessibilityHint: 'Uploads files' },
];

describe('ChoiceCards lineSize', () => {
  it('with compact density and a 12 px line size, draws the line at 12 px and keeps the 13 px title', () => {
    render(<ChoiceCards accessibilityLabel="How to start" density="compact" lineSize={12} options={OPTIONS} testID="mode" value="link" onChange={jest.fn()} />);

    const line = screen.getByText('The applicant uploads.');

    expect(getComputedStyle(line).fontSize).toBe('12px');
    expect(getComputedStyle(line).lineHeight).toBe('17.4px');
    expect(getComputedStyle(screen.getByText('Send a link')).fontSize).toBe('13px');
  });

  it('with compact density and no line size, keeps the 13 px line', () => {
    render(<ChoiceCards accessibilityLabel="How to start" density="compact" options={OPTIONS} testID="mode" value="link" onChange={jest.fn()} />);

    const line = screen.getByText('The applicant uploads.');

    expect(getComputedStyle(line).fontSize).toBe('13px');
  });

  it('with regular density and a 14 px line size, draws the line at 14 px', () => {
    render(<ChoiceCards accessibilityLabel="How to start" lineSize={14} options={OPTIONS} testID="mode" value="link" onChange={jest.fn()} />);

    const line = screen.getByText('You upload the files.');

    expect(getComputedStyle(line).fontSize).toBe('14px');
  });
});
