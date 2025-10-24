import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Textform from './Textform';

const baseTheme = {
  name: 'light',
  backgroundColor: 'white',
  navbarClass: 'navbar-light bg-light',
  textColor: '#042743',
  buttonColor: 'primary'
};

function setup(initialText = '') {
  const showAlert = jest.fn();
  render(<Textform heading="Enter the text to analyze below" theme={baseTheme} showAlert={showAlert} />);
  const textarea = screen.getByRole('textbox');
  if (initialText) {
    fireEvent.change(textarea, { target: { value: initialText } });
  }
  return { textarea, showAlert };
}

describe('Textform component behaviors', () => {
  test('should convert text to uppercase and show alert', () => {
    const { textarea, showAlert } = setup('hello World');
    const btn = screen.getByRole('button', { name: /convert to uppercase/i });
    fireEvent.click(btn);
    expect(textarea).toHaveValue('HELLO WORLD');
    expect(showAlert).toHaveBeenCalledWith('Converted to uppercase!', 'success');
  });

  test('should convert text to lowercase and show alert', () => {
    const { textarea, showAlert } = setup('HeLLo WORLD');
    const btn = screen.getByRole('button', { name: /convert to lowercase/i });
    fireEvent.click(btn);
    expect(textarea).toHaveValue('hello world');
    expect(showAlert).toHaveBeenCalledWith('Converted to lowercase!', 'success');
  });

  test('should clear text and show alert', () => {
    const { textarea, showAlert } = setup('some text');
    const btn = screen.getByRole('button', { name: /clear text/i });
    fireEvent.click(btn);
    expect(textarea).toHaveValue('');
    expect(showAlert).toHaveBeenCalledWith('Text Cleared!', 'success');
  });

  test('should remove extra spaces and show alert', () => {
    const { textarea, showAlert } = setup('This   has   extra    spaces');
    const btn = screen.getByRole('button', { name: /remove extra spaces/i });
    fireEvent.click(btn);
    expect(textarea).toHaveValue('This has extra spaces');
    expect(showAlert).toHaveBeenCalledWith('Extra spaces removed!', 'success');
  });

  test('should update summary word and character counts', () => {
    const { textarea } = setup('Hello   world');
    // After removing extra spaces, there are 2 words and 11 chars in original input
    // But summary should reflect current textarea state; ensure counts update when typing
    fireEvent.change(textarea, { target: { value: 'One two three' } });
    expect(screen.getByText(/your text summary/i)).toBeInTheDocument();
    expect(screen.getByText(/3 words and 13 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/0\.024 minutes read/i)).toBeInTheDocument();
  });

  test('should disable action buttons when textarea is empty', () => {
    setup('');
    const buttons = [
      /convert to uppercase/i,
      /convert to lowercase/i,
      /clear text/i,
      /copy text/i,
      /remove extra spaces/i,
      /speak/i
    ];
    buttons.forEach((name) => {
      expect(screen.getByRole('button', { name })).toBeDisabled();
    });
  });

  test('should enable action buttons when textarea has text', () => {
    setup('abc');
    const buttons = [
      /convert to uppercase/i,
      /convert to lowercase/i,
      /clear text/i,
      /copy text/i,
      /remove extra spaces/i,
      /speak/i
    ];
    buttons.forEach((name) => {
      expect(screen.getByRole('button', { name })).not.toBeDisabled();
    });
  });

  test('should copy text to clipboard and show alert', async () => {
    const writeText = jest.fn().mockResolvedValue();
    Object.assign(navigator, { clipboard: { writeText } });
    const { showAlert } = setup('copy me');
    const btn = screen.getByRole('button', { name: /copy text/i });
    fireEvent.click(btn);
    expect(writeText).toHaveBeenCalledWith('copy me');
    expect(showAlert).toHaveBeenCalledWith('Copied to Clipboard!', 'success');
  });

  test('should speak the text using SpeechSynthesis', () => {
    const speak = jest.fn();
    const mockUtterance = function () { this.text = ''; };
    window.speechSynthesis = { speak };
    window.SpeechSynthesisUtterance = mockUtterance;

    setup('say this');
    const btn = screen.getByRole('button', { name: /speak/i });
    fireEvent.click(btn);
    expect(speak).toHaveBeenCalled();
    const utterArg = speak.mock.calls[0][0];
    expect(utterArg.text).toBe('say this');
  });
});
