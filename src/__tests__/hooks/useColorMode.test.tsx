import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import useColorMode from '@/hooks/useColorMode';

describe('useColorMode storage synchronization', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = '';
  });

  it('resets to dark when another tab clears local storage', () => {
    const { result } = renderHook(() => useColorMode());
    expect(result.current.theme).toBe('light');

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: null, storageArea: localStorage }),
      );
    });

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('ignores theme and clear events from session storage', () => {
    const { result } = renderHook(() => useColorMode());
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'theme',
          newValue: 'dark',
          storageArea: sessionStorage,
        }),
      );
      window.dispatchEvent(
        new StorageEvent('storage', { key: null, storageArea: sessionStorage }),
      );
    });
    expect(result.current.theme).toBe('light');
  });
});
