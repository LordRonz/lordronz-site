import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { normalizeBlogSlug, writeNewBlogFile } from '@/scripts/utils/file';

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

describe('writeNewBlogFile', () => {
  it('preserves a post created by another writer after slug validation', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'blog-'));
    const slug = normalizeBlogSlug('New Post.MDX');
    const filepath = join(directory, `${slug}.mdx`);

    try {
      await writeNewBlogFile(filepath, 'First post');
      await expect(
        writeNewBlogFile(filepath, 'Second post'),
      ).rejects.toMatchObject({
        code: 'EEXIST',
      });
      expect(await readFile(filepath, 'utf8')).toBe('First post');
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});
