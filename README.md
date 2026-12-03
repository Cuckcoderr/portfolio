# Portfolio

Personal portfolio of Amardeep Singh Grewal, built with [Astro](https://astro.build/) and
[Tailwind CSS](https://tailwindcss.com/), and published with GitHub Pages at
<https://cuckcoderr.github.io/portfolio/>.

## Credits

This site is based on the open-source portfolio template by
[Lauren Sauvillers](https://github.com/Sauvillers/portfolio) (MIT license). Illustrations are from
[unDraw](https://undraw.co/), icons from Google and [Iconify](https://iconify.design/), and the font is
[Inter](https://rsms.me/inter/).

## Development

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev       # local dev server
npm run build     # production build into ./dist
npm run preview   # preview the production build
```

All page content lives in `src/config.ts`. Theme colors live in `src/styles/global.css`.

The site is served from `/portfolio` (see `BASE` in `src/config.ts`). If the repository is ever renamed to
`cuckcoderr.github.io`, set `BASE` to `''`.

## Deployment

Pushing to `main` runs `.github/workflows/astro.yml`, which builds the site and deploys it to GitHub Pages
(Settings > Pages > Source: GitHub Actions).

## License

MIT, see [LICENSE](LICENSE).
