import throttle from 'lodash-es/throttle';
import { useEffect, useState } from 'react';

import type { PostHeading } from '@/types/frontmatters';

const useScrollSpy = (headings?: PostHeading[]) => {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const sections = headings
      ? headings.map(({ id }) => document.getElementById(id))
      : Array.from(document.querySelectorAll('.mdx :is(h1,h2,h3)[id]'));

    const update = throttle(() => {
      let active = null;
      for (const section of sections) {
        if (!section) continue;
        if (section.getBoundingClientRect().top > 150) break;
        active = section.id;
      }
      setActiveSection(active);
    }, 80);

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      update.cancel();
    };
  }, [headings]);

  return activeSection;
};

export default useScrollSpy;
