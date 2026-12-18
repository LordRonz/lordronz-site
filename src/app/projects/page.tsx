import type { Metadata, NextPage } from 'next';

import ProjectsPage from '@/components/pages/ProjectsPage';
import { generateSeoMetadata } from '@/lib/generateSeoMetadata';

export const generateMetadata = (): Metadata => {
  return generateSeoMetadata({
    templateTitle: 'Projects',
    description:
      'Developer tools, React Native libraries, web apps, bots, and APIs built by Aaron Christopher.',
  });
};

const Page: NextPage = () => {
  return <ProjectsPage />;
};

export default Page;
