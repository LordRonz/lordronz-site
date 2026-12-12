import Giscus from '@giscus/react';
import { useInView } from 'react-intersection-observer';

import useColorMode from '@/hooks/useColorMode';

const REPO_ID = 'R_kgDOGnxT4Q';
const CATEGORY_ID = 'DIC_kwDOGnxT4c4CSHzx';

const Comment = () => {
  const { theme } = useColorMode();
  const { ref, inView } = useInView({
    rootMargin: '900px 0px',
    triggerOnce: true,
    fallbackInView: true,
  });

  return (
    <section ref={ref} aria-label='Comments' className='min-h-64'>
      {inView && (
        <Giscus
          key={theme}
          repo='LordRonz/lordronz-site'
          repoId={REPO_ID}
          category='General'
          categoryId={CATEGORY_ID}
          mapping='pathname'
          reactionsEnabled='0'
          emitMetadata='0'
          theme={theme}
        />
      )}
    </section>
  );
};

export default Comment;
