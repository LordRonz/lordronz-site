import { readdir, readFile } from 'fs/promises';
import matter from 'gray-matter';
import type { Element, Root } from 'hast';
import { toString } from 'hast-util-to-string';
import { bundleMDX } from 'mdx-bundler';
import { join } from 'path';
import readingTime from 'reading-time';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

import type {
  BlogFrontmatter,
  ContentType,
  Frontmatter,
  PickFrontmatter,
  PostHeading,
} from '@/types/frontmatters';

export const getFiles = async (type: ContentType, subfolders = '') =>
  await readdir(join(process.cwd(), 'src', 'contents', type, subfolders));

export const getFileBySlug = async (type: ContentType, slug: string) => {
  const source = slug
    ? await readFile(
        join(process.cwd(), 'src', 'contents', type, `${slug}.mdx`),
        'utf8',
      )
    : await readFile(
        join(process.cwd(), 'src', 'contents', `${type}.mdx`),
        'utf8',
      );

  const headings: PostHeading[] = [];
  const collectHeadings = () => (tree: Root) => {
    if (type !== 'blog') return;
    const sections = tree.children.filter(
      (node): node is Element =>
        node.type === 'element' && /^h[1-6]$/.test(node.tagName),
    );
    // Some older posts start their sections at h1. Reserve it for the title.
    const shift = sections.some((node) => node.tagName === 'h1') ? 1 : 0;
    for (const section of sections) {
      const level = Number(section.tagName[1]);
      section.tagName = `h${Math.min(6, level + shift)}`;
      const { id } = section.properties;
      if (level <= 3 && typeof id === 'string') {
        headings.push({ id, level, text: toString(section) });
      }
    }
  };

  const { code, frontmatter } = await bundleMDX({
    source,
    mdxOptions(options) {
      options.remarkPlugins = [...(options?.remarkPlugins ?? []), remarkGfm];
      options.rehypePlugins = [
        ...(options?.rehypePlugins ?? []),
        rehypeSlug,
        collectHeadings,
        () =>
          rehypePrettyCode({
            theme: {
              dark: 'one-dark-pro',
              light: 'github-light',
            },
          }),
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'wrap',
            properties: { className: ['hash-anchor'] },
          },
        ],
      ];
      return options;
    },
  });

  return {
    code,
    headings,
    frontmatter: {
      wordCount: source.split(/\s+/gu).length,
      readingTime: readingTime(source),
      slug: slug || '',
      ...frontmatter,
    } as BlogFrontmatter,
  };
};

export const getAllFilesFrontmatter = async <T extends ContentType>(
  type: T,
) => {
  const files = await readdir(join(process.cwd(), 'src', 'contents', type));

  return await files.reduce(
    async (allPosts: Promise<PickFrontmatter<T>[]>, postSlug) => {
      const source = await readFile(
        join(process.cwd(), 'src', 'contents', type, postSlug),
        'utf8',
      );
      const { data } = matter(source);

      const res = [
        {
          ...(data as PickFrontmatter<T>),
          slug: postSlug.replace('.mdx', ''),
          readingTime: readingTime(source),
        },
        ...(await allPosts),
      ];
      return res;
    },
    Promise.resolve([]),
  );
};

export const getRecommendations = async (currSlug: string) => {
  const frontmatters = await getAllFilesFrontmatter('blog');

  // Get current frontmatter
  const currentFm = frontmatters.find((fm) => fm.slug === currSlug);

  // Remove currentFm and Bahasa Posts, then randomize order
  const otherFms = frontmatters
    .filter((fm) => !fm.slug.startsWith('id-') && fm.slug !== currSlug)
    .sort(() => Math.random() - 0.5);

  // Find with similar tags
  const recommendations = otherFms.filter((op) =>
    op.tags.split(',').some((p) => currentFm?.tags.split(',').includes(p)),
  );

  // Populate with random recommendations if not enough
  const threeRecommendations =
    recommendations.length >= 3
      ? recommendations
      : [
          ...recommendations,
          ...otherFms.filter(
            (fm) => !recommendations.some((r) => r.slug === fm.slug),
          ),
        ];

  // Only return first three
  return threeRecommendations.slice(0, 3);
};

/**
 * Get and order frontmatters by specified array
 */
export const getFeatured = <T extends Frontmatter>(
  contents: T[],
  features: string[],
) => {
  // override as T because there is no typechecking on the features array
  return features.map(
    (feat) => contents.find((content) => content.slug === feat) as T,
  );
};
