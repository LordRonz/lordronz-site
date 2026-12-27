import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import PageProgress from '@/components/PageProgress';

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

describe('Render page progress', () => {
  it('updates progress on mount, scroll, and resize', () => {
    const root = document.documentElement;
    const properties = ['scrollHeight', 'clientHeight', 'scrollTop'] as const;
    const originals = properties.map((key) =>
      Object.getOwnPropertyDescriptor(root, key),
    );
    const setMetric = (key: (typeof properties)[number], value: number) =>
      Object.defineProperty(root, key, { configurable: true, value });

    try {
      setMetric('scrollHeight', 1000);
      setMetric('clientHeight', 500);
      setMetric('scrollTop', 250);
      const { getByTestId, unmount } = render(
        <PageProgress data-testid='progress' />,
      );
      expect(getByTestId('progress')).toHaveStyle({ width: '50%' });

      setMetric('scrollTop', 500);
      fireEvent.scroll(window);
      expect(getByTestId('progress')).toHaveStyle({ width: '100%' });

      setMetric('clientHeight', 0);
      fireEvent.resize(window);
      expect(getByTestId('progress')).toHaveStyle({ width: '50%' });
      unmount();
    } finally {
      properties.forEach((key, index) => {
        const original = originals[index];
        if (original) Object.defineProperty(root, key, original);
        else Reflect.deleteProperty(root, key);
      });
    }
  });

  it('renders a page progress', () => {
    render(
      <div className='h-[200vh]'>
        <PageProgress />
        Test
      </div>,
    );

    fireEvent.scroll(window, { target: { scrollY: 500 } });

    const tooltip = screen.getByText('Test');

    expect(tooltip).toBeInTheDocument();
  });

  it('renders a page progress with props', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      writable: true,
      configurable: true,
      value: 900,
    });

    Object.defineProperty(document.documentElement, 'clientHeight', {
      writable: true,
      configurable: true,
      value: 800,
    });

    render(
      <div style={{ height: '2069px', padding: '2069px' }}>
        <PageProgress color='#fff' height={69} dir='rtl' />
        Test
      </div>,
    );

    fireEvent.scroll(window, { target: { scrollY: 500 } });

    const tooltip = screen.getByText('Test');

    expect(tooltip).toBeInTheDocument();
  });
});
