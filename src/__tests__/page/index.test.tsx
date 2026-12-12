import { fireEvent, render, screen } from '@testing-library/react';
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils';
import { vi } from 'vitest';

import Home from '@/app/page';

vi.mock('next/router', () => ({
  useRouter() {
    return {
      route: '/',
      pathname: '',
      query: '',
      asPath: '',
    };
  },
}));

global.ResizeObserver = class ResizeObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
};

describe('Home', () => {
  beforeEach(() => {
    mockAllIsIntersecting(true);
  });
  it('renders a heading', async () => {
    render(<Home />);

    const heading = await screen.findByRole('heading', {
      name: /hey, i’m aaron/i,
    });

    expect(heading).toBeInTheDocument();
  });

  it('introduces Aaron’s development work and use of AI coding tools', async () => {
    render(<Home />);

    const paragraph = await screen.findByText(
      /I build apps for the web and mobile/i,
    );

    expect(paragraph).toHaveTextContent(/AI coding tools/i);
  });

  it('can scroll', async () => {
    render(<Home />);

    const heading = await screen.findByRole('heading', {
      name: /hey, i’m aaron/i,
    });

    expect(heading).toBeInTheDocument();

    fireEvent.scroll(document.documentElement, { target: { scrollTop: 100 } });

    expect(heading).toBeInTheDocument();
  });

  it('renders a GitHub link', async () => {
    render(<Home />);

    const link = await screen.findByRole('link', {
      name: /browse the code on github/i,
    });

    expect(link).toBeInTheDocument();
  });
});
