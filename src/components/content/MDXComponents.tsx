import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import '@/styles/mdx.css';

import dynamic from 'next/dynamic';
import Image from 'next/image';

import { Pre } from '@/components/content/CustomCode';
import SplitImage, { Split } from '@/components/content/SplitImage';
import CloudinaryImg from '@/components/images/CloudinaryImg';
import CustomLink from '@/components/links/CustomLink';

const MDXComponents = {
  a: CustomLink,
  Image,
  pre: Pre,
  CloudinaryImg,
  LiteYouTubeEmbed: dynamic(() => import('react-lite-youtube-embed')),
  SplitImage,
  Split,
  TechIcons: dynamic(() => import('@/components/TechIcons')),
  GitHubCard: dynamic(() => import('@/components/content/card/GitHubCard')),
  GitHubEmbed: dynamic(() => import('@/components/content/card/GitHubEmbed')),
};

export default MDXComponents;
