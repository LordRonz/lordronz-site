import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, it, vi } from 'vitest';

import QuotesPage from '@/components/pages/QuotesPage';

vi.mock('@/assets/images/typewriter-small.avif', () => ({
  default: { src: '/typewriter-small.avif' },
}));

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(
  navigator,
  'clipboard',
);

const quote = (text: string) => [
  {
    id: 1,
    quote: text,
    author: 'Robert Frost',
    created_at: '',
    updated_at: '',
  },
];

const response = (data: unknown, ok = true) =>
  ({ ok, json: async () => data }) as Response;

describe('QuotesPage', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (originalClipboardDescriptor) {
      Object.defineProperty(
        navigator,
        'clipboard',
        originalClipboardDescriptor,
      );
    } else {
      Reflect.deleteProperty(navigator, 'clipboard');
    }
  });

  it('retains the visible quote after refresh failure and retries with the tag', async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock
      .mockResolvedValueOnce(response(quote('The first quote.')))
      .mockRejectedValueOnce(new Error('Network unavailable'))
      .mockResolvedValueOnce(response(quote('The next quote.')));
    const user = userEvent.setup();

    render(<QuotesPage tagParam='inspiration & hope' />);
    expect(await screen.findByText(/The first quote\./)).toBeVisible();
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      '/quotes-api/random?tag=inspiration+%26+hope',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );

    await user.click(screen.getByRole('button', { name: 'New quote' }));
    expect(await screen.findByRole('status', { name: '' })).toHaveTextContent(
      'Couldn’t load another quote',
    );
    expect(screen.getByText(/The first quote\./)).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'New quote' }));
    expect(await screen.findByText(/The next quote\./)).toBeVisible();
    expect(fetchMock).toHaveBeenNthCalledWith(
      3,
      '/quotes-api/random?tag=inspiration+%26+hope',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('announces copy success below the centered controls', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
    vi.mocked(fetch).mockResolvedValue(response(quote('The best way out.')));

    render(<QuotesPage />);
    await screen.findByText(/The best way out\./);
    const copyButton = screen.getByRole('button', { name: 'Copy quote' });
    const feedback = screen.getByRole('status');
    const controlsRow = copyButton.parentElement;

    await user.click(copyButton);
    await waitFor(() => expect(feedback).toHaveTextContent('Copied'));
    expect(feedback.parentElement?.firstElementChild).toBe(controlsRow);
  });

  it('announces copy failure below the controls', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi
          .fn()
          .mockRejectedValue(new Error('Clipboard unavailable')),
      },
    });
    vi.mocked(fetch).mockResolvedValue(response(quote('The best way out.')));

    render(<QuotesPage />);
    await screen.findByText(/The best way out\./);
    const copyButton = screen.getByRole('button', { name: 'Copy quote' });
    const feedback = screen.getByRole('status');

    await user.click(copyButton);
    await waitFor(() => expect(feedback).toHaveTextContent('Copy failed'));
  });
});
