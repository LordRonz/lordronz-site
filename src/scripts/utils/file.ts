export const normalizeBlogSlug = (value: string): string | null => {
  const slug = value
    .toLowerCase()
    .trim()
    .replaceAll(' ', '')
    .replace(/\.mdx$/, '');
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
};
