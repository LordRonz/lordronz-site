import type { Metadata, NextPage } from 'next';

import TicTacToePage from '@/components/pages/apps/TTTPage';
import { generateSeoMetadata } from '@/lib/generateSeoMetadata';

export const generateMetadata = (): Metadata => {
  return generateSeoMetadata({
    templateTitle: 'Tic-tac-toe',
    description:
      'Play a quick game of tic-tac-toe with a friend on the same device.',
  });
};

const Page: NextPage = () => {
  return <TicTacToePage />;
};

export default Page;
