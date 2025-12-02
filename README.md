# Password Generator

A modern Next.js 16 password generator app that creates secure 6-6-6 format passwords.

## Features

-   🔒 Secure password generation using crypto.getRandomValues
-   🌓 Dark/Light theme toggle with system preference detection
-   📱 Responsive design
-   ⚡ Built with Next.js 16 and React 19
-   🎨 Modern UI with CSS variables

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploy to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Your app will be deployed!

For more details, check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Password Format

The generator creates passwords in the format: `xxxxxx-xxxxxx-xxxxxx`

-   Each group contains 6 characters
-   Uses unambiguous characters (excludes 0, l, I, O)
-   Maximum of 3 numbers per password
-   Maximum of 3 consecutive numbers
-   Uses cryptographically secure random number generation
