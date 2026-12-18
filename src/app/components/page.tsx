import type { Metadata, NextPage } from 'next';

import ComponentsPage from '@/components/pages/ComponentsPage';
import { generateSeoMetadata } from '@/lib/generateSeoMetadata';

export const generateMetadata = (): Metadata => {
  return generateSeoMetadata({
    templateTitle: 'Components',
    description:
      'Try the buttons and links used on my site in light and dark mode.',
  });
};

const Page: NextPage = () => {
  return <ComponentsPage />;
};

export default Page;
