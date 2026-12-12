import { buildUrl } from 'cloudinary-build-url';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useState } from 'react';

import clsxm from '@/lib/clsxm';

const CustomLightbox = dynamic(() => import('./CustomLightbox'));

type CloudinaryImgType = {
  publicId: string;
  height: string | number;
  width: string | number;
  alt: string;
  title?: string;
  className?: string;
  preview?: boolean;
  noStyle?: boolean;
  aspect?: {
    width: number;
    height: number;
  };
  mdx?: boolean;
  priority?: boolean;
  sizes?: string;
} & React.ComponentPropsWithoutRef<'figure'>;

export const cloudinaryCloudName = 'lordronz';

const CloudinaryImg = ({
  publicId,
  height,
  width,
  alt,
  title,
  className,
  preview = true,
  noStyle = false,
  mdx = false,
  priority = false,
  sizes,
  style,
  aspect,
  ...rest
}: CloudinaryImgType) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const url = buildUrl(publicId, {
    cloud: {
      cloudName: cloudinaryCloudName,
    },
    transformations: {
      rawTransformation: aspect
        ? `c_fill,ar_${aspect.width}:${aspect.height},w_${width}`
        : undefined,
    },
  });

  return (
    <figure
      className={clsxm(
        'relative',
        {
          'overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-800': !noStyle,
          'mx-auto w-full': mdx && +width <= 800,
        },
        className,
      )}
      style={{
        aspectRatio: aspect
          ? `${aspect.width} / ${aspect.height}`
          : `${width} / ${height}`,
        ...(mdx && +width <= 800 ? { maxWidth: width } : {}),
        ...style,
      }}
      {...rest}
    >
      <Image
        fill
        sizes={sizes ?? `(max-width: ${width}px) 100vw, ${width}px`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={aspect ? 'object-cover' : 'object-contain'}
        src={url}
        alt={alt}
        title={title}
      />
      {preview && (
        <button
          type='button'
          aria-label={alt ? `Enlarge ${alt}` : 'Enlarge cover photo'}
          className='absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-300'
          onClick={() => setIsOpen(true)}
        />
      )}
      {isOpen && (
        <CustomLightbox
          open={isOpen}
          close={() => setIsOpen(false)}
          slides={[{ src: url, alt }]}
        />
      )}
    </figure>
  );
};

export default CloudinaryImg;
