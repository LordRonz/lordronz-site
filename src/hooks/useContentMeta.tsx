import { useEffect, useRef } from 'react';
import useSWR from 'swr';

import { incrementBlogView } from '@/lib/actions/incrementBlogView';
import fetchJson from '@/lib/fetchJson';

const useContentMeta = (
  slug: string,
  { runIncrement = false }: { runIncrement?: boolean } = {},
) => {
  const lastIncrementedSlug = useRef<string | null>(null);

  const { data: allContentMeta, mutate } = useSWR<{
    result: { currentViews: number };
  }>(`/api/content/${slug}`, fetchJson);

  useEffect(() => {
    if (runIncrement && lastIncrementedSlug.current !== slug) {
      lastIncrementedSlug.current = slug;
      incrementBlogView(slug)
        .then((currentViews) => mutate({ result: { currentViews } }))
        .catch((error) =>
          console.error('Failed to increment blog views:', error),
        );
    }
  }, [mutate, runIncrement, slug]);

  return allContentMeta?.result;
};

export default useContentMeta;
