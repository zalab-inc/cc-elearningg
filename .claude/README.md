# LearnHub E-Learning Platform - Claude Code Configuration

This directory contains Claude Code configuration for the LearnHub e-learning platform.

## Project Overview

LearnHub is a modern e-learning platform built with:
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Available Commands

- `/dev` - Start the development server
- `/build` - Build for production

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/
│   ├── ui/          # Reusable UI components (Button, Card, CourseCard)
│   ├── layout/      # Layout components (Header, Footer)
│   └── home/        # Home page components (Hero, Features, PopularCourses)
├── lib/             # Utility functions
└── types/           # TypeScript type definitions
```

## Development

1. Install dependencies: `pnpm install`
2. Run dev server: `pnpm dev`
3. Open [http://localhost:3000](http://localhost:3000)

## Key Features

- Responsive design with Tailwind CSS
- Dark mode support
- TypeScript for type safety
- Modern React patterns with React 19
- Component-based architecture
