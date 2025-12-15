
import { render, screen } from '@testing-library/react';
import { Header } from '@/components/global/Header';
import { describe, it, expect } from 'vitest';

describe('Header', () => {
  it('renders the header with the company name', () => {
    render(<Header />);
    const companyName = screen.getByText(/Silicone Innovations/i);
    expect(companyName).toBeInTheDocument();
  });
});
