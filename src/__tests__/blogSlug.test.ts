import { describe, expect, it } from 'vitest';

import { normalizeBlogSlug } from '@/scripts/utils/file';

describe('normalizeBlogSlug', () => {
  it.each([
    ['A New Blog.MDX', 'anewblog'],
    ['  hello-world  ', 'hello-world'],
    ['2026-retrospective', '2026-retrospective'],
  ])('normalizes %s', (input, slug) => {
    expect(normalizeBlogSlug(input)).toBe(slug);
  });

  it.each([
    '',
    '..',
    '../outside',
    'nested/file',
    'nested\\file',
    '/tmp/outside',
    'C:\\outside',
    'file.txt',
    '%2e%2e%2fother',
  ])('rejects unsafe or invalid slug %s', (input) => {
    expect(normalizeBlogSlug(input)).toBeNull();
  });
});
