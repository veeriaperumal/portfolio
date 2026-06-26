# Setup Instructions

## 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your real contact info, social links, and API keys.

## 2. Install Dependencies

```bash
npm install
```

## 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 4. Placeholder Replacements

| Placeholder | File(s) | Replace With |
|---|---|---|
| `/images/profile-placeholder.svg` | `app/about/page.tsx` | Your profile photo (200×200px, JPEG/WebP) |
| `/images/og-default.png` | `app/layout.tsx` | OG image (1200×630px, PNG) |
| `/files/resume.pdf` | `public/files/resume.pdf` | Your resume PDF |
| `.env.local` env vars | `lib/constants.ts` | Real values from env |

## 5. 3D Animation (Optional)

To activate the R3F 3D scene instead of the gradient placeholder:

```bash
npm install three @react-three/fiber @react-three/drei
```

Then edit `components/sections/hero-3d.tsx` and follow the comments inside.

## 6. Build for Production

```bash
npm run build
npm run start
```

## 7. Deploy to Vercel

```bash
npx vercel --prod
```

Set environment variables in Vercel project settings.
Submit `/sitemap.xml` to Google Search Console.
