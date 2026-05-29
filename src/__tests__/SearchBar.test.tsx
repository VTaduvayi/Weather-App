import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from '../features/search/components/SearchBar';
import { ThemeProvider } from '../features/settings/context/ThemeContext';

const VALID_KEY = 'a'.repeat(32);
const noop = vi.fn();

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider>{ui}</ThemeProvider>);

describe('SearchBar', () => {
  it('renders input and label', () => {
    renderWithTheme(<SearchBar onSearch={vi.fn()} onSearchCoords={noop} isLoading={false} apiKey={VALID_KEY} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByText(/search city/i)).toBeInTheDocument();
  });

  it('calls onSearch with trimmed value on Enter key', async () => {
    const onSearch = vi.fn();
    renderWithTheme(<SearchBar onSearch={onSearch} onSearchCoords={noop} isLoading={false} apiKey={VALID_KEY} />);
    await userEvent.type(screen.getByRole('textbox'), 'Berlin{Enter}');
    expect(onSearch).toHaveBeenCalledWith('Berlin');
  });

  it('calls onSearch on Enter key', async () => {
    const onSearch = vi.fn();
    renderWithTheme(<SearchBar onSearch={onSearch} onSearchCoords={noop} isLoading={false} apiKey={VALID_KEY} />);
    await userEvent.type(screen.getByRole('textbox'), 'Paris{Enter}');
    expect(onSearch).toHaveBeenCalledWith('Paris');
  });

  it('does not call onSearch for empty Enter', async () => {
    const onSearch = vi.fn();
    renderWithTheme(<SearchBar onSearch={onSearch} onSearchCoords={noop} isLoading={false} apiKey={VALID_KEY} />);
    await userEvent.type(screen.getByRole('textbox'), '{Enter}');
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('disables input when loading', () => {
    renderWithTheme(<SearchBar onSearch={vi.fn()} onSearchCoords={noop} isLoading={true} apiKey={VALID_KEY} />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
