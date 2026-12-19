import { fireEvent, render, screen } from '@testing-library/react';

import { FileInput } from './FileInput';

function renderInput(overrides: Partial<React.ComponentProps<typeof FileInput>> = {}): jest.Mock {
  const onFiles = jest.fn();
  render(
    <FileInput
      accept=".pdf,image/*"
      accessibilityHint="Adds a document to the case"
      accessibilityLabel="Upload document"
      testID="doc-upload"
      onFiles={onFiles}
      {...overrides}
    />,
  );
  return onFiles;
}

describe('FileInput', () => {
  it('on web, renders a file input under the testID with the accept list', () => {
    renderInput();

    const input = screen.getByTestId('doc-upload') as HTMLInputElement;

    expect([input.tagName, input.type, input.accept]).toEqual(['INPUT', 'file', '.pdf,image/*']);
  });

  it('with chosen files, calls onFiles with every file', () => {
    const onFiles = renderInput({ multiple: true });
    const first = new File(['a'], 'a.pdf', { type: 'application/pdf' });
    const second = new File(['b'], 'b.png', { type: 'image/png' });

    fireEvent.change(screen.getByTestId('doc-upload'), { target: { files: [first, second] } });

    expect(onFiles).toHaveBeenCalledWith([first, second]);
  });

  it('with no file chosen, does not call onFiles', () => {
    const onFiles = renderInput();

    fireEvent.change(screen.getByTestId('doc-upload'), { target: { files: [] } });

    expect(onFiles).not.toHaveBeenCalled();
  });

  it('with a label, hint and described-by id, exposes them on the input', () => {
    renderInput({ describedById: 'doc-help', id: 'doc-control' });

    const input = screen.getByTestId('doc-upload');

    expect([input.getAttribute('aria-label'), input.getAttribute('title'), input.getAttribute('aria-describedby'), input.id]).toEqual(['Upload document', 'Adds a document to the case', 'doc-help', 'doc-control']);
  });

  it('with disabled set, disables the input', () => {
    renderInput({ disabled: true });

    const input = screen.getByTestId('doc-upload') as HTMLInputElement;

    expect(input.disabled).toBe(true);
  });

  it('with disabled set and a file chosen, does not call onFiles', () => {
    const onFiles = renderInput({ disabled: true });
    const file = new File(['a'], 'a.pdf', { type: 'application/pdf' });

    fireEvent.change(screen.getByTestId('doc-upload'), { target: { files: [file] } });

    expect(onFiles).not.toHaveBeenCalled();
  });
});

describe('FileInput styled web field', () => {
  it('with a placeholder and nothing chosen, shows the placeholder', () => {
    renderInput({ placeholder: 'Choose a file (CSV, XML, ZIP)' });

    const shown = screen.getByTestId('doc-upload-name').textContent;

    expect(shown).toBe('Choose a file (CSV, XML, ZIP)');
  });

  it('with a placeholder and a chosen file, shows its name and calls onFiles', () => {
    const onFiles = renderInput({ placeholder: 'Choose a file' });
    const file = new File(['a'], 'list.csv', { type: 'text/csv' });

    fireEvent.change(screen.getByTestId('doc-upload'), { target: { files: [file] } });

    expect([screen.getByTestId('doc-upload-name').textContent, onFiles.mock.calls[0][0]]).toEqual(['list.csv', [file]]);
  });

  it('with a placeholder, disabled set and a file chosen, keeps the placeholder and does not call onFiles', () => {
    const onFiles = renderInput({ disabled: true, placeholder: 'Choose a file' });
    const file = new File(['a'], 'list.csv', { type: 'text/csv' });

    fireEvent.change(screen.getByTestId('doc-upload'), { target: { files: [file] } });

    expect([screen.getByTestId('doc-upload-name').textContent, onFiles.mock.calls.length]).toEqual(['Choose a file', 0]);
  });

  it('with a placeholder, keeps the testID input not fully transparent so a tour step can target it', () => {
    renderInput({ placeholder: 'Choose a file' });

    const opacity = window.getComputedStyle(screen.getByTestId('doc-upload')).opacity;

    expect([opacity !== '0', Number(opacity) < 0.01]).toEqual([true, true]);
  });
});
