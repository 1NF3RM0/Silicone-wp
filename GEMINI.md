# Project: Silicone-wp

## Project Overview

This is a pnpm monorepo containing a single Next.js web application in the `packages/web` directory. The web application is the digital presence for **Silicone Innovations**, a company that provides intelligent software solutions by combining AI acceleration with human expertise.

The project is built with TypeScript, Tailwind CSS, and uses Vitest for testing. The front-end is designed to be clean, modern, and accessible, with a dark-mode-first aesthetic.

## Brand and Identity

The `silicone_innovations_brand_guide.md` file outlines the core principles of the brand.

*   **Core Narrative:** The synthesis of code and cognition. Silicone Innovations uses AI as an accelerator while expert engineers provide architectural oversight, security, and quality assurance.
*   **Tagline:** "Human Insight. AI Acceleration."
*   **Values:** Transparency, Quality, Security, Efficiency, and Maintainability.
*   **Visual System:**
    *   **Color Palette:** A dark-mode-first palette with a deep charcoal background, off-white text, and a vibrant blue accent.
    *   **Typography:** `Satoshi` for headings and body, and `JetBrains Mono` for code and accents.
    *   **Iconography:** Lucide Icons (minimalist, line-art).

## Building and Running

To get started with the web application, navigate to the `packages/web` directory and run the following commands:

**Installation:**

```bash
npm install
```

**Running the development server:**

```bash
npm run dev
```

This will start the development server on [http://localhost:3000](http://localhost:3000).

**Building for production:**

```bash
npm run build
```

**Running in production mode:**

```bash
npm run start
```

**Running tests:**

```bash
npm run test
```

## Development Conventions

### Code Style

The project uses ESLint and Prettier for code linting and formatting. There's a pre-commit hook configured with husky and lint-staged to automatically format files before committing.

### Testing

The project uses Vitest for unit and component testing. Test files are located alongside the source files with a `.test.ts` or `.test.tsx` extension. Playwright is also set up for end-to-end testing, with test files located in the `tests` directory.

### Branching and Commits

There are no explicit conventions for branching or commit messages in the provided files.

### Aliases

The project uses the following path alias in the `tsconfig.json` file:

*   `@/*`:  `./*` (resolves to the root of the `packages/web` directory)