# LoopMind - Cinematic Dark UI

A modern, dark-themed web application with cinematic animations and scroll effects, inspired by LlamaIndex's design patterns.

## Features

- 🎨 Dark cinematic theme
- ✨ Smooth scroll animations using Intersection Observer
- 🎬 Framer Motion animations
- 📱 Responsive design
- 🚀 Next.js 14 with TypeScript
- 🎯 Tailwind CSS for styling

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Animation Features

- **Scroll-triggered animations**: Elements animate as they enter the viewport
- **Gradient animations**: Dynamic gradient backgrounds
- **Smooth transitions**: All interactions have smooth animations
- **Parallax effects**: Depth and movement on scroll
- **Intersection Observer**: Efficient scroll-based animations

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Intersection Observer API

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Diagram.tsx
│   │   ├── Stats.tsx
│   │   ├── Features.tsx
│   │   ├── Testimonials.tsx
│   │   └── CTA.tsx
│   └── ui/
│       └── Gradient.tsx
└── hooks/
    └── useScrollTrigger.ts
```

