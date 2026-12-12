# Copper + Cloves — Plant-Based Wellness Cafés, Bangalore

## Vision
Copper + Cloves (C+C) runs plant-based wellness cafés in Bangalore, a daily meal subscription, and The Studio, a community space for movement, creativity and connection. The website is the brand's digital front door: it presents the cafés, sells the meal subscription, and points people to the community, The Studio and the Journal.

Target: Bangalore's health-conscious professionals, fitness enthusiasts and mindful eaters looking for plant-based food that is made properly.

## Locations
- **Indiranagar** café
- **Lavelle Road** café
- **Domlur / The Studio**: yoga and Pilates brunches, sound healing, creative workshops and Analog Club (monthly digital detox)

## Design
**Direction:** Calm, warm and editorial. Real C+C photography (never AI-generated imagery), generous whitespace, soft rounded corners.

**Images:** hosted on S3, not in the repo: `https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/<file>` (Journal photos in `website/journal/<post-slug>.jpg`). Use these full URLs; do not add images to `public/`.

**Palette** (tokens in `src/styles/globals.css`, mapped in `tailwind.config.ts`; light theme only):
- Oat `#F4EEE6`: page background (`--background`, `--oat`)
- Charcoal `#232322`: text (`--foreground`)
- Kale `#305853`: deep green for headings and nav (`--secondary`, `--kale`)
- Sage `#8E947A`: primary buttons and accents (`--primary`, `--accent`, `--sage`)
- Copper `#C5A394`: highlight accent (`--copper`)
- Mushroom `#B8A38F`: borders and muted surfaces (`--muted`, `--border`, `--mushroom`)

**Typography:** Playfair Display (`font-display`, headings) and Inter (`font-sans`, body), loaded from Google Fonts.

## Pages
1. **Home (`/`):** hero "Wellness, Made Simple.", brand manifesto, Our Ecosystem (Cafés, Meal Subscription, The Studio, Community, Recipes & Journal), products, community, The Studio, Journal teaser.
2. **Our Cafés (`/cafes`):** café philosophy, the three locations with photo carousels, The Analog Club, Instagram feed (Behold widget), FAQ, WhatsApp community and Urbanaut events links.
3. **Meal Subscription (`/subscription`):** benefits, how it works, credit-based plans (Weekday Essentials, Everyday Balance, Daily Nourishment, Fully Nourished), Trial Pack, FAQ. Orders happen on WhatsApp; there is no online checkout.
4. **The Journal (`/blog` and `/blog/<slug>`):** recipe and mindful-living posts, each its own page file; the index lists them with category filters.
5. **Careers (`/careers`):** culture, why join, applications by email.
6. **Contact (`/contact`):** contact details, catering and event-space enquiries, a message form that opens an email, and directions for each location.

## Global Components
- `Navigation`: sticky header with logo, links (Our Cafés, Meal Subscription, Journal, Careers, Contact) and a mobile menu.
- `Footer`: brand statement, Instagram and WhatsApp community, quick links, locations.
- `SEO`: per-page title, description and social image.

## Out of scope (for now)
No CMS, database, user accounts or payments. Legal policy pages (privacy, terms, refunds) do not exist yet; add them to the footer once their content is written.
