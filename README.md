# abdurafeyf-web

My personal website, live at [abdurafeyf.vercel.app](https://abdurafeyf.vercel.app). Built with [Astro](https://astro.build) and hosted on Vercel.

## Editing content

| What                      | Where                                     |
| :------------------------ | :---------------------------------------- |
| Bio (English)             | `src/pages/about.md`                      |
| Bio (Urdu)                | `src/pages/urdu.astro`                    |
| Posts                     | `posts/*.md`                              |
| Publications              | `publications/*.md`                       |
| Urdu publication summaries | `publications/urdu/*.md`                 |
| Name, email, descriptions | `src/config.js`                           |
| PDFs and images           | `public/assets/` (link as `/assets/...`)  |

An Urdu summary's `slug` must match the English publication's `slug`.

## Running it locally

Needs Node 24.

| Command           | Action                              |
| :---------------- | :---------------------------------- |
| `npm install`     | Install dependencies                |
| `npm run dev`     | Start the site at `localhost:4321`  |
| `npm run build`   | Build the site into `./dist/`       |
| `npm run preview` | Preview the build                   |

## Credits

Based on [blahg](https://github.com/cassidoo/blahg) by Cassidy Williams.
