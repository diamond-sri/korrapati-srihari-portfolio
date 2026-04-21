# korrapati-srihari-portfolio

Static portfolio site designed for Cloudflare Pages.

## Local preview

Run a local static server from the repo root:

```bash
python3 -m http.server 4321
```

Then open `http://localhost:4321`.

## Deploy to Cloudflare Pages

1. Push this repo to GitHub.
2. In Cloudflare Pages, create a new project from the GitHub repo.
3. Use these settings:
   - Framework preset: `None`
   - Build command: leave blank
   - Build output directory: `/`
4. Deploy.

## Content updates

- Global name, social links, featured text, and project metadata live in `assets/js/content.js`
- Long-form project pages live in `projects/<slug>/index.html`
- Resume content lives in `resume/index.html`
- Kudos content is rendered from `assets/js/content.js`

## Future additions

- Add GitHub and purchase links to each project object in `assets/js/content.js`
- Drop those links into the project body or extend the project metadata panel
- Replace starter SVG artwork with screenshots, product images, or mockups
