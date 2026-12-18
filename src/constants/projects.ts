import { LINK_SHORTENER_URL } from '@/constants/env';

export const categoryByKind = {
  Plugin: 'Tools',
  Library: 'Tools',
  'Web app': 'Apps',
  Game: 'Apps',
  Bot: 'Bots',
  API: 'APIs',
} as const;

export type Project = {
  title: string;
  kind: keyof typeof categoryByKind;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  npm?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: 'Figmagent',
    kind: 'Plugin',
    description:
      'A local Figma plugin that exports layouts, screenshots, and assets for AI coding tools.',
    tags: ['TypeScript', 'Rust', 'WebAssembly'],
    github: 'LordRonz/figmagent',
  },
  {
    title: 'React Native Frame Grab',
    kind: 'Library',
    description:
      'Extracts a video frame as a JPEG on iOS and Android without passing image data through JavaScript.',
    tags: ['React Native', 'Swift', 'Kotlin'],
    github: 'LordRonz/react-native-frame-grab',
    npm: 'react-native-frame-grab',
  },
  {
    title: 'React Native Nitro Squircle',
    kind: 'Library',
    description:
      'Draws Figma-style smooth corners on iOS and Android with a shared C++ geometry engine.',
    tags: ['React Native', 'Nitro', 'C++'],
    github: 'LordRonz/react-native-nitro-squircle',
    npm: 'react-native-nitro-squircle',
  },
  {
    title: 'Spigger',
    kind: 'Game',
    description: 'A space shooter where arithmetic changes your firepower.',
    tags: ['Swift', 'SwiftUI'],
    github: 'LordRonz/spigger',
    image: 'spigger.webp',
  },
  {
    title: 'Validin',
    kind: 'API',
    description:
      'Reads Indonesian ID cards (KTP) with OCR to fill in a verification form.',
    tags: ['OCR', 'Google Cloud'],
    github: 'capstone-bangkeith',
  },
  {
    title: 'String Palette',
    kind: 'Library',
    description:
      'Turns strings into consistent hex colors for tags, avatars, and charts. No dependencies.',
    tags: ['TypeScript'],
    github: 'LordRonz/string-palette',
    npm: 'string-palette',
  },
  {
    title: 'Risaikuru',
    kind: 'Web app',
    description: 'A web app that classifies waste as organic or reusable.',
    tags: ['Next.js', 'TypeScript'],
    github: 'LordRonz/risaikuru-fe',
    demo: 'https://risaikuru.vercel.app/',
    image: 'risaikuru.png',
  },
  {
    title: 'DTK Class Helper',
    kind: 'Web app',
    description: 'A class finder for computer engineering students at ITS.',
    tags: ['Next.js', 'TypeScript'],
    github: 'LordRonz/dtk-class-helper',
    demo: 'https://dtk-class.vercel.app/',
    image: 'dtk_class.png',
  },
  {
    title: 'Link Shortener',
    kind: 'Web app',
    description:
      'My short links and profile links, managed through the Notion API.',
    tags: ['Next.js', 'TypeScript', 'Notion'],
    github: 'LordRonz/short-link',
    demo: `${LINK_SHORTENER_URL}/`,
    image: 'short_link.png',
  },
  {
    title: 'Telemogus',
    kind: 'Bot',
    description: 'A Telegram bot with a game of rock, paper, scissors.',
    tags: ['Python', 'python-telegram-bot'],
    github: 'telemogus',
    image: 'telemogus.png',
  },
  {
    title: 'Pesan Awanama',
    kind: 'Web app',
    description:
      'An anonymous inbox where people can leave me a message. Built with FaunaDB.',
    tags: ['Next.js', 'TypeScript', 'FaunaDB'],
    github: 'LordRonz/pesan-awanama',
    demo: 'https://lr-anon.vercel.app/',
    image: 'pesan_awanama.png',
  },
  {
    title: 'Apimogus',
    kind: 'API',
    description: 'A Cloudflare Worker that serves Among Us ASCII art.',
    tags: ['TypeScript', 'Cloudflare Workers'],
    github: 'LordRonz/apimogus',
    demo: 'https://apimogus.ronz.workers.dev/',
    image: 'apimogus.png',
  },
  {
    title: 'Pog Bot',
    kind: 'Bot',
    description: 'A Discord bot with custom commands built with discord.js.',
    tags: ['TypeScript', 'discord.js'],
    github: 'LordRonz/pog-bot',
  },
  {
    title: 'Ronz Amogus',
    kind: 'Bot',
    description: 'A Discord bot built with discord.py. Some commands are NSFW.',
    tags: ['Python', 'discord.py'],
    github: 'LordRonz/ronz-amogus',
  },
  {
    title: 'Ronz Vulp',
    kind: 'Bot',
    description: 'A LINE bot written in Go. Includes an NSFW command.',
    tags: ['Go', 'LINE'],
    github: 'LordRonz/ronz-vulp',
  },
];
