# Copper + Cloves website

The marketing website for Copper + Cloves: the cafés, the meal subscription, The Studio and the Journal. Built with Next.js 15 (pages router), React 19, TypeScript, Tailwind CSS and shadcn/ui, and deployed on Vercel. The project was started in Softgen.

All content lives in the page files. There is no CMS, database or backend: subscription orders go to WhatsApp, and the contact form opens an email.

## Running it locally

You need Node.js 22.

```bash
npm ci        # install dependencies
npm run dev   # start the dev server at http://localhost:3000
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

If Node 22 came from Homebrew (`node@22`), it is not on your PATH by default. Prefix commands with `PATH="/opt/homebrew/opt/node@22/bin:$PATH"`.

## Where things are

| Path | What's there |
|---|---|
| `src/pages/` | One file per page: `index` (Home), `cafes`, `subscription`, `blog`, `careers`, `contact`, `404` |
| `src/pages/blog/` | One file per Journal post; its URL is `/blog/<file name>` |
| `src/components/` | `Navigation`, `Footer` and `SEO`, shared by every page |
| `src/components/ui/` | shadcn/ui building blocks (buttons, cards, carousel, accordion, …) |
| `src/styles/globals.css` | Brand colour tokens and fonts |
| `tailwind.config.ts` | Maps the tokens to Tailwind classes such as `bg-kale` and `text-copper` |
| S3: `copper-cloves-website` bucket (ap-south-1), `website/` folder | All photos, the logo and the social image, linked by full URL (see below) |
| `public/` | The favicon, and a square logo icon the site doesn't currently use |
| `.softgen/` | Softgen's project brief and task history |

## Common changes

**Add a Journal post.** Copy an existing file in `src/pages/blog/`, rename it to the post's URL slug, and update its content and `SEO` details. Then add an entry with the same `slug` to the `articles` list in `src/pages/blog.tsx` so it appears in the Journal.

**Add or swap a photo.** Images are not kept in this repository. Resize the photo to at most 2560 px on the long edge, give it a name with no spaces, and upload it to the `website/` folder of the `copper-cloves-website` S3 bucket (only that folder is public) (Journal photos go in `website/journal/`, named after the post's slug). Then use its full link in the page, for example `https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/journal/pea-smash.jpg`. Next.js serves smaller copies to visitors automatically.

**Change brand colours or fonts.** Edit the tokens in `src/styles/globals.css`. Some sections also use hard-coded colours such as `#305853`, so search for the hex value as well.

## Deploying

Vercel builds the site from this repository (`vercel.json` sets the framework and a security header).
