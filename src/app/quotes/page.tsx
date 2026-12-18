import type { Metadata } from 'next';

import QuotesPage from '@/components/pages/QuotesPage';
import { generateSeoMetadata } from '@/lib/generateSeoMetadata';

export const generateMetadata = (): Metadata => {
  return generateSeoMetadata({
    templateTitle: 'Quotes',
    description: 'Random quotes fetched from an API I built',
  });
};

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { tag } = await searchParams;
  const tagParam = typeof tag === 'string' ? tag : undefined;
  return <QuotesPage key={tagParam} tagParam={tagParam} />;
};

export default Page;
