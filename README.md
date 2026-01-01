# ReelCap

A quiet year-in-review experience. Twelve reels. Twelve months. One meme each.

ReelCap is a vertical reel-style viewer for 2025's most memorable memes—one for each month. No likes, no comments, no autoplay. Just recognition and memory.

## The Idea

This isn't a social app parody. It's a simple archive of shared culture from the year, presented in a format that feels familiar but calm. Scroll through, recognize the moment, move on.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Controls

- **Scroll** or **Arrow Keys (↑/↓)** to move between reels
- **j/k** for vim-style navigation
- **Home/End** to jump to first/last reel
- Click the **dots** on the right to jump to a specific month

## Adding Your Memes

Replace the placeholder images in `public/memes/` with your own:

```
public/memes/
├── 01-january.jpg
├── 02-february.jpg
├── 03-march.jpg
├── 04-april.jpg
├── 05-may.jpg
├── 06-june.jpg
├── 07-july.jpg
├── 08-august.jpg
├── 09-september.jpg
├── 10-october.jpg
├── 11-november.jpg
└── 12-december.jpg
```

Image format is flexible—.jpg, .png, .webp, or .gif all work. Just update the file extensions in `src/data/reels.ts` if needed.

The interface expects vertical (9:16 aspect ratio) images, but will handle any aspect ratio gracefully using `object-contain`.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/reelcap)

Or:

```bash
npm i -g vercel
vercel
```

## Technical Notes

- Built with Next.js 14 (App Router) + TypeScript
- Tailwind CSS for styling
- CSS scroll-snap for smooth reel transitions
- Respects `prefers-reduced-motion`
- No external dependencies beyond the framework

## Design Principles

- Neutral, archival aesthetic
- Focused on content, not container
- Subtle motion, no flourishes
- One thing done well
