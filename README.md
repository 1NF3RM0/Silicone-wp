# Silicone-wp

## Project Overview

This is a pnpm monorepo containing a single Next.js web application located in the `packages/web` directory. This web application serves as the digital presence for **Silicone Innovations**, a company dedicated to providing intelligent software solutions by combining AI acceleration with human expertise.

**Tagline:** Human Insight. AI Acceleration.

## Features

*   **Next.js:** A React framework for building full-stack web applications.
*   **TypeScript:** For type-safe code.
*   **Tailwind CSS:** A utility-first CSS framework for rapid UI development, with a dark-mode-first aesthetic.
*   **Vitest:** A fast unit and component test framework.
*   **Playwright:** For robust end-to-end testing.
*   **Framer Motion:** For declarative animations and gestures.
*   **Dark-Mode First:** Designed with a primary dark theme, with basic light mode support.

## Getting Started

To get started with the web application, navigate to the `packages/web` directory and run the following commands:

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```
This will start the development server, typically on `http://localhost:3000` or `http://localhost:3001`.

### Building for Production

```bash
npm run build
```

### Running in Production Mode

```bash
npm run start
```

### Running Tests

```bash
npm run test
```

## Project Structure

The core web application resides in `packages/web`. Key directories include:

*   `app/`: Next.js App Router pages and layouts.
*   `src/components/`: Reusable React components, organized by features and global elements.
*   `public/`: Static assets.
*   `tests/`: Playwright end-to-end tests.

## Brand and Identity

**Core Narrative:** Silicone Innovations synthesizes code and cognition, using AI as an accelerator while expert engineers provide architectural oversight, security, and quality assurance.

**Values:** Transparency, Quality, Security, Efficiency, and Maintainability.

**Visual System:**
*   **Color Palette:** A dark-mode-first palette featuring a deep charcoal background, off-white text, and a vibrant blue accent. Basic light mode colors are also defined.
*   **Typography:** `Satoshi` for headings and body, and `JetBrains Mono` for code and accents.
*   **Iconography:** Lucide Icons (minimalist, line-art).

## Development Conventions

### Code Style

The project uses ESLint and Prettier for code linting and formatting. A pre-commit hook with Husky and lint-staged automatically formats files before committing.

### Testing

*   **Unit/Component Tests:** Vitest is used, with test files located alongside source files (`.test.ts` or `.test.tsx`).
*   **End-to-End Tests:** Playwright is configured, with test files in the `tests` directory.

### Aliases

The project uses the following path alias in `tsconfig.json`:
*   `@/*`: Resolves to the root of the `packages/web` directory.
