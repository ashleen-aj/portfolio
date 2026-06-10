# Student Portfolio Website

A professional, fully responsive student portfolio built with React, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Features

- Sticky navigation with active section highlighting
- Dark / Light mode toggle
- Typing animation in hero section
- Animated skill cards with progress indicators
- Project filtering and featured project styling
- Contact form with validation
- Fully responsive (mobile, tablet, desktop)
- SEO-friendly structure and accessibility best practices

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- React Icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customization

Edit `src/data/portfolioData.js` to update:

- Personal information and social links
- About section content
- Skills and proficiency levels
- Projects and links

Replace `public/resume.pdf` with your actual resume file.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # Theme context provider
├── data/           # Portfolio content data
├── hooks/          # Custom React hooks
├── sections/       # Page sections
├── App.jsx
├── main.jsx
└── index.css
```

## License

MIT
