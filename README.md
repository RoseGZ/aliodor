# Aliodor

Security from both sides. **Day** is blue team material (guides, beginner lessons), **night** is red team
material (lab write-ups). The cat in the header switches sides, and does it by itself when a visitor moves
from one kind of material to the other.

## Writing

Every page is a Markdown file. Add a file and it appears on the site.

| Folder | Section | Side |
| --- | --- | --- |
| `src/content/guides/` | Incident guides | day |
| `src/content/learn/` | Beginner lessons | day |
| `src/content/labs/` | Lab solutions | night |
| `src/content/blog/` | Blog | per post (optional) |
| `src/content/work/` | Personal work | per item (optional) |

Each file starts with:

```yaml
---
title: "Title of the page"
description: "One sentence shown in lists and under the title."
date: 2026-12-17
level: beginner        # optional: beginner | intermediate | advanced
tags: [phishing]       # optional
side: night            # optional, blog and work only: day | night
draft: true            # optional: keeps the page off the site
---
```

The file name becomes the address: `labs/my-box.md` is published at `/labs/my-box/`.

## Running it locally

```bash
npm install
npm run dev
```

## Changing the look

- Colours of both sides: top of `src/styles/global.css`
- Section names and descriptions: `src/site.ts`
- The cat and its transition: `src/components/Cat.astro` and `src/layouts/Base.astro`

## Publishing

Pushing to `main` builds and deploys the site with GitHub Pages
(`.github/workflows/deploy.yml`). In the repository, set **Settings → Pages → Source** to **GitHub Actions**.
For a custom domain, add it under **Settings → Pages → Custom domain** and point the domain's DNS at GitHub.
