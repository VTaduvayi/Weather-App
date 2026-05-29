import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeatherCard } from '../features/weather/components/WeatherCard';
import { ThemeProvider } from '../features/settings/context/ThemeContext';
import { WeatherData } from '../features/weather/types/weather';

const mockWeather: WeatherData = {
  city: 'Berlin', country: 'DE',
  temperature: 18, feelsLike: 16,
  description: 'clear sky', icon: '01d',
  humidity: 60, windSpeed: 15,
  minTemp: 12, maxTemp: 22,
  sunrise: 1700000000, sunset: 1700040000,
  timezone: 3600, fetchedAt: 1700000000000,
};

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider>{ui}</ThemeProvider>);

describe('WeatherCard', () => {
  it('renders city and country', () => {
    renderWithTheme(<WeatherCard weather={mockWeather} />);
    expect(screen.getByText('Berlin')).toBeInTheDocument();
    expect(screen.getByText('DE')).toBeInTheDocument();
  });

  it('renders temperature', () => {
    renderWithTheme(<WeatherCard weather={mockWeather} />);
    expect(screen.getByText('18°')).toBeInTheDocument();
  });

  it('renders capitalised description', () => {
    renderWithTheme(<WeatherCard weather={mockWeather} />);
    expect(screen.getByText(/Clear sky/)).toBeInTheDocument();
  });

  it('renders min/max temperatures', () => {
    renderWithTheme(<WeatherCard weather={mockWeather} />);
    expect(screen.getByText('12°')).toBeInTheDocument();
    expect(screen.getByText('22°')).toBeInTheDocument();
  });

  it('renders all stat items', () => {
    renderWithTheme(<WeatherCard weather={mockWeather} />);
    expect(screen.getByText('15 km/h')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  it('renders description even with invalid icon', () => {
    const badIcon = { ...mockWeather, icon: '../evil' };
    renderWithTheme(<WeatherCard weather={badIcon} />);
    // Icon removed — only description text should be present
    expect(screen.getByText(/Clear sky/)).toBeInTheDocument();
  });
});
