import type { ReactNode } from 'react';

import UnstyledLink from '@/components/links/UnstyledLink';

type TechnologyProps = {
  name: string;
  icon: string;
  children: ReactNode;
};

const Technology = ({ name, icon, children }: TechnologyProps) => (
  <details>
    <summary>
      <svg aria-hidden='true'>
        <use href={`/images/tech.svg#${icon}`} />
      </svg>
      {name}
      <span aria-hidden='true'>+</span>
    </summary>
    <p>{children}</p>
  </details>
);

const TechGroup = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div>
    <h3 className='mb-2 font-mono text-lg font-semibold tracking-tight text-primary-500 lg:text-xl dark:text-coral'>
      {title}
    </h3>
    {children}
  </div>
);

const TechStack = () => (
  <div className='tech-stack grid gap-y-8 md:grid-cols-3 md:gap-x-[4vw]'>
    <TechGroup title='Languages'>
      <Technology name='Go' icon='go'>
        I build backend APIs in{' '}
        <UnstyledLink href='https://go.dev/'>Go</UnstyledLink>, usually with
        PostgreSQL for storage and Redis for caching.
      </Technology>
      <Technology name='TypeScript' icon='typescript'>
        I use{' '}
        <UnstyledLink href='https://www.typescriptlang.org/'>
          TypeScript
        </UnstyledLink>{' '}
        in my React apps to catch mistakes before they reach the browser.
      </Technology>
      <Technology name='Python' icon='python'>
        I reach for{' '}
        <UnstyledLink href='https://www.python.org/'>Python</UnstyledLink> to
        automate everyday tasks and solve capture the flag challenges.
      </Technology>
      <Technology name='Swift' icon='swift'>
        I learned{' '}
        <UnstyledLink href='https://developer.apple.com/swift/'>
          Swift
        </UnstyledLink>{' '}
        at the{' '}
        <UnstyledLink href='https://appledeveloperacademy.uc.ac.id/'>
          Apple Developer Academy
        </UnstyledLink>
        . One of the apps my team released was{' '}
        <UnstyledLink href='https://apps.apple.com/us/app/moco-kids/id6471516950'>
          Moco Kids
        </UnstyledLink>
        .
      </Technology>
      <Technology name='C++' icon='cplusplus'>
        I’ve used{' '}
        <UnstyledLink href='https://www.cplusplus.com/'>C++</UnstyledLink> for
        competitive programming, Arduino projects and game development.
      </Technology>
      <Technology name='C#' icon='csharp'>
        I’ve built web apps in{' '}
        <UnstyledLink href='https://learn.microsoft.com/en-us/dotnet/csharp/'>
          C#
        </UnstyledLink>{' '}
        with{' '}
        <UnstyledLink href='https://dotnet.microsoft.com/en-us/apps/aspnet/web-apps/blazor'>
          Blazor
        </UnstyledLink>
        .
      </Technology>
    </TechGroup>
    <TechGroup title='Frameworks &amp; UI'>
      <Technology name='React' icon='react'>
        <UnstyledLink href='https://react.dev/'>React</UnstyledLink> was the
        first frontend framework I learned. I use{' '}
        <UnstyledLink href='https://reactnative.dev'>React Native</UnstyledLink>{' '}
        to build mobile interfaces with the same component model.
      </Technology>
      <Technology name='Next.js' icon='nextjs'>
        I use <UnstyledLink href='https://nextjs.org'>Next.js</UnstyledLink> for
        sites like this one. I can generate pages ahead of time and keep API
        routes in the same project.
      </Technology>
      <Technology name='Flutter' icon='flutter'>
        I use <UnstyledLink href='https://flutter.dev/'>Flutter</UnstyledLink>{' '}
        when I want fine control over layouts and animations across platforms.
      </Technology>
      <Technology name='Tailwind CSS' icon='tailwind'>
        I style components with{' '}
        <UnstyledLink href='https://tailwindcss.com/'>
          Tailwind CSS
        </UnstyledLink>
        . I recommend the{' '}
        <UnstyledLink href='https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss'>
          VS Code extension
        </UnstyledLink>{' '}
        for class suggestions.
      </Technology>
      <Technology name='Django' icon='django'>
        <UnstyledLink href='https://www.djangoproject.com/'>
          Django
        </UnstyledLink>{' '}
        is one of my favorite Python web frameworks. Django REST Framework adds
        support for REST APIs.
      </Technology>
      <Technology name='NestJS' icon='nestjs'>
        <UnstyledLink href='https://nestjs.com/'>NestJS</UnstyledLink> is my
        go-to framework for Node.js backends.
      </Technology>
    </TechGroup>
    <TechGroup title='Backend &amp; systems'>
      <Technology name='Node.js' icon='nodejs'>
        With <UnstyledLink href='https://nodejs.org/'>Node.js</UnstyledLink>, I
        can write JavaScript on both sides of an API.
      </Technology>
      <Technology name='Express' icon='express'>
        I use <UnstyledLink href='https://expressjs.com/'>Express</UnstyledLink>{' '}
        to build REST APIs in Node.js.
      </Technology>
      <Technology name='PostgreSQL' icon='postgresql'>
        <UnstyledLink href='https://www.postgresql.org/'>
          PostgreSQL
        </UnstyledLink>{' '}
        is my first choice for relational data because of its speed and
        reliability.
      </Technology>
      <Technology name='MongoDB' icon='mongodb'>
        I choose{' '}
        <UnstyledLink href='https://www.mongodb.com/'>MongoDB</UnstyledLink>{' '}
        when I need a flexible document database.
      </Technology>
      <Technology name='Redis' icon='redis'>
        I’ve used <UnstyledLink href='https://redis.io/'>Redis</UnstyledLink>{' '}
        for caching in nearly every backend project I’ve built.
      </Technology>
      <Technology name='Arch Linux' icon='arch'>
        <UnstyledLink href='https://archlinux.org/'>Arch Linux</UnstyledLink> is
        my main operating system for development. I use Arch, btw.
      </Technology>
    </TechGroup>
  </div>
);

export default TechStack;
