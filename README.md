# VidBloq Landing Page

A Next.js landing page for VidBloq - blockchain-powered video monetization platform.

## Features

- ✅ No gradients - solid color design
- ✅ Fully responsive on all screen sizes
- ✅ Built with Next.js 14 + TypeScript
- ✅ Tailwind CSS for styling
- ✅ Ready for Vercel deployment

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

## Project Structure

```
vidbloq-landing/
├── app/
│   ├── globals.css       # Global styles with Tailwind
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page component
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All text, buttons, spacing, and layouts are optimized for each breakpoint.
