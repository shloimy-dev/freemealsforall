# Free Meals For All — Landing Site

Next.js 15 (App Router) + TypeScript strict + MUI v6. Styled after the SCN food program flyer (magenta on cream, bold display, food-photo collage).

## Stack

- **Next.js 15** App Router
- **TypeScript** (strict)
- **MUI v6** + Emotion
- **Vercel** target deploy
- **Resend** scaffolded for enrollment form (env-ready, route to be added when form arrives)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Push to GitHub

This project was scaffolded outside a git repo. To push:

```bash
# in the project root
git init
git add .
git commit -m "feat: initial landing site"

# create empty repo on github.com (no README, no gitignore), then:
git branch -M main
git remote add origin https://github.com/<your-username>/freemealsforall.git
git push -u origin main
```

## Deploy to Vercel

1. Import the repo at https://vercel.com/new
2. Framework auto-detected (Next.js)
3. No env vars needed yet — add `RESEND_API_KEY` when the enrollment form lands

## Project structure

```
src/
  app/
    layout.tsx     # Fonts (Anton + Manrope), MUI cache, theme, metadata
    page.tsx       # Composes Hero + EnrollSection + Footer
  components/
    Hero.tsx           # Big magenta headline, eligibility list, food collage
    EnrollSection.tsx  # Email + phone CTA cards — form replaces "coming soon" block
    Footer.tsx
  theme/
    theme.ts       # MUI theme + flyer color tokens
```

## Where the form goes

When you send the form spec, it slots into `src/components/EnrollSection.tsx` (replace the dashed "coming soon" block with the form, post to `/api/enroll`). API route will live at `src/app/api/enroll/route.ts` and use Resend with env vars from `.env.example`.

## Images

Currently using Unsplash food photography as placeholders (configured in `next.config.ts`). Swap the URLs in `src/components/Hero.tsx` (`FOOD_IMAGES` array) for your own when ready.

## Contact (from flyer)

- Email: Enroll@freemealsforall.com
- Phone/Text: 347.889.1268
