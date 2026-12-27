import { act, render, screen } from '@testing-library/react';
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils';
import { vi } from 'vitest';

import NowPlaying, { AnimatedBars } from '@/components/NowPlaying';
import { TooltipProvider } from '@/components/ui/tooltip';
import { WEBSITE_URL } from '@/constants/env';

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

describe('NowPlaying', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    mockAllIsIntersecting(true);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders a now playing', () => {
    render(
      <TooltipProvider>
        <NowPlaying />
      </TooltipProvider>,
    );

    const button = screen.getByText('Not Playing');

    expect(button).toBeInTheDocument();
  });

  it('renders a now playing with fetched value', async () => {
    vi.useRealTimers();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        isPlaying: true,
        songUrl: `${WEBSITE_URL}`,
        title: 'banger',
        artist: 'Test Artist',
      }),
    } as Response);

    render(
      <TooltipProvider>
        <NowPlaying />
      </TooltipProvider>,
    );

    mockAllIsIntersecting(true);

    const songTitle = await screen.findByText('banger', {}, { timeout: 3000 });
    expect(songTitle).toBeInTheDocument();

    expect(screen.getByText('Test Artist')).toBeInTheDocument();
  });

  it('renders animated bars', () => {
    render(<AnimatedBars data-testid='animated-bars' />);

    const button = screen.getByTestId('animated-bars');

    expect(button).toBeInTheDocument();
  });

  it('ignores an older request that completes after a newer one', async () => {
    let resolveFirst!: (response: Response) => void;
    let resolveSecond!: (response: Response) => void;
    vi.spyOn(globalThis, 'fetch')
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveFirst = resolve;
          }),
      )
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveSecond = resolve;
          }),
      );

    render(<NowPlaying />);
    act(() => mockAllIsIntersecting(true));
    act(() => {
      vi.advanceTimersByTime(20000);
    });

    const response = (title: string) =>
      new Response(
        JSON.stringify({
          isPlaying: true,
          songUrl: 'https://example.com',
          title,
          artist: 'Artist',
        }),
      );
    await act(async () => {
      resolveSecond(response('New song'));
    });
    expect(screen.getByText('New song')).toBeInTheDocument();
    await act(async () => {
      resolveFirst(response('Old song'));
    });
    expect(screen.getByText('New song')).toBeInTheDocument();
    expect(screen.queryByText('Old song')).not.toBeInTheDocument();
  });

  it('keeps the newer song when an older request fails', async () => {
    let rejectFirst!: (error: Error) => void;
    vi.spyOn(globalThis, 'fetch')
      .mockImplementationOnce(
        () =>
          new Promise((_, reject) => {
            rejectFirst = reject;
          }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            isPlaying: true,
            songUrl: 'https://example.com',
            title: 'New song',
            artist: 'Artist',
          }),
        ),
      );

    render(<NowPlaying />);
    act(() => mockAllIsIntersecting(true));
    await act(async () => {
      vi.advanceTimersByTime(20000);
    });
    expect(screen.getByText('New song')).toBeInTheDocument();
    await act(async () => {
      rejectFirst(new Error('offline'));
    });
    expect(screen.getByText('New song')).toBeInTheDocument();
  });

  it('ignores a response after the widget leaves view', async () => {
    let resolveRequest!: (response: Response) => void;
    vi.spyOn(globalThis, 'fetch').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        }),
    );
    render(<NowPlaying />);
    act(() => mockAllIsIntersecting(true));
    act(() => mockAllIsIntersecting(false));
    await act(async () => {
      resolveRequest(
        new Response(
          JSON.stringify({
            isPlaying: true,
            songUrl: 'https://example.com',
            title: 'Old song',
            artist: 'Artist',
          }),
        ),
      );
    });
    expect(screen.queryByText('Old song')).not.toBeInTheDocument();
  });

  it('shows the fallback when the latest request fails', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            isPlaying: true,
            songUrl: 'https://example.com',
            title: 'Song',
            artist: 'Artist',
          }),
        ),
      )
      .mockRejectedValueOnce(new Error('offline'));
    render(<NowPlaying />);
    await act(async () => {
      mockAllIsIntersecting(true);
    });
    expect(screen.getByText('Song')).toBeInTheDocument();
    await act(async () => {
      vi.advanceTimersByTime(20000);
    });
    expect(screen.getByText('Not Playing')).toBeInTheDocument();
  });
});
