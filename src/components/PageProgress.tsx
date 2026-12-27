import React, { useEffect, useState } from 'react';

export type PageProgressProps = {
  color?: string;
  height?: number;
  dir?: 'ltr' | 'rtl';
} & React.ComponentPropsWithoutRef<'div'>;

const PageProgress = ({
  color,
  height,
  dir = 'ltr',
  ...props
}: PageProgressProps) => {
  const [width, setWidth] = useState<string>('0');

  useEffect(() => {
    const watchScrolling = () => {
      const { scrollHeight, clientHeight, scrollTop } =
        document.documentElement;
      const winScroll = document.body.scrollTop || scrollTop;
      const winHeight = scrollHeight - clientHeight;
      const progress = winHeight > 0 ? winScroll / winHeight : 0;
      setWidth(`${Math.min(100, Math.max(0, progress * 100))}%`);
    };

    watchScrolling();
    window.addEventListener('scroll', watchScrolling, { passive: true });
    window.addEventListener('resize', watchScrolling);
    return () => {
      window.removeEventListener('scroll', watchScrolling);
      window.removeEventListener('resize', watchScrolling);
    };
  }, []);

  const progressStyle: React.CSSProperties = {
    marginTop: 0,
    padding: 0,
    background: color || 'skyblue',
    position: 'fixed',
    height: height || 4,
    width: width,
    top: 0,
    right: dir === 'ltr' ? 'auto' : 0,
    zIndex: 99,
    transition: 'width 200ms ease-out',
  };

  return <div style={progressStyle} {...props} />;
};

export default React.memo(PageProgress);
