import { writeFile } from 'node:fs/promises';

export const normalizeBlogSlug = (value: string): string | null => {
  const slug = value
    .toLowerCase()
    .trim()
    .replaceAll(' ', '')
    .replace(/\.mdx$/, '');
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
};

export const writeNewBlogFile = (filepath: string, content: string) =>
  writeFile(filepath, content, { flag: 'wx' });
