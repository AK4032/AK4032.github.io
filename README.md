# Adi Krishnamoorthy

Personal website, deployed with GitHub Pages: [https://ak4032.github.io](https://ak4032.github.io)

## How to edit

| What | File |
|------|------|
| Name, LinkedIn, Google Scholar, GitHub | `_config.yml` |
| Homepage bio | `index.md` |
| Animated introduction | the `roles` line in `index.md` |
| Research papers and their pages | files in `_research/` |
| Research demos | `assets/js/research/` |
| Favorites on the homepage (hidden until you add some) | `_data/favorites.yml` |
| Travel map pins | `_data/trips.yml` |
| Travel diary | `pages/travel.md` |
| Restaurant tiers | `_data/restaurants.yml` |
| Festivals | `_data/festivals.yml` |
| Tabs / navbar | `_layouts/default.html` |
| Navbar icons | `_includes/icons/` |
| Light / dark switch | `assets/js/site.js` |
| Colors, fonts | `assets/css/academic.css` (GitHub Pages uses `style.css` for its default theme) |
| Profile photo and site icon | replace `assets/imgs/profile.png` |
| CV | `pages/cv.md` (or link a PDF from the navbar) |
| Blog / bookmarks pages | files in `pages/` |
| General blog posts (bubbles) | files in `_posts/` |

To add a new tab, create a markdown file in `pages/` with this header:

```yaml
---
layout: default
title: My New Page
---
```

Then add a link in `_layouts/default.html`. Jekyll turns `pages/my-new-page.md` into `/pages/my-new-page.html`.

## How to add a General blog bubble

Clicking **Blog** or **Blog → General** opens a page of post “bubbles,” like [aritang.github.io](https://aritang.github.io/). Travel, Restaurants, and Festivals stay as their own dropdown pages. Anything else goes here.

1. Add a file under `_posts/` named **exactly** `YYYY-MM-DD-short-slug.md`.
   - The date must be real (`2026-08-19` is fine; `2024-07-35` is not).
   - Use hyphens, not spaces: `2026-08-19-test-second.md` works, `Test _second.md` does not.
   - Jekyll ignores any file in `_posts/` that does not match this pattern, so it will never show up on the site.
2. Use this header, then write the post below it:

```yaml
---
layout: default
title: My new post
excerpt: One or two sentences that appear on the bubble.
---
```

3. Push to GitHub. A new bubble appears on the General blog page and links to `/blog/short-slug.html`.

## Adding a paper

Copy a file in `_research/`, then change the details at the top and the text below them. Remove the `script` line unless the page has a demo.
The homepage always shows the paper with the newest `date`, and its title links to the first entry under `links`. `kind` decides the heading it appears under on the Research page: `Working paper`, `Publication` or `Undergraduate thesis`.

Google Scholar does not let websites read its listings, so new papers have to be added by hand.

## Adding a trip, restaurant, festival, or favorite

Each file in `_data/` starts with comments that show the format. Copy the example, fill it in, and push.
For a new trip, write the diary in `pages/travel.md`, then add its stops to `_data/trips.yml`.

Math renders in blog posts and research pages. To use it on another page, add `math: true` to that page's header.

## Previewing locally

Run `bundle install` and `bundle exec jekyll serve`, then visit
`http://localhost:4000`.

## Getting the site onto Google

Google has not indexed https://ak4032.github.io yet. That is normal for a new personal site with few inbound links. Verification is **not** something I can finish for you: Google Search Console only accepts the Google account that owns the site.

The repo already has `robots.txt` and a sitemap at https://ak4032.github.io/sitemap.xml. To verify with the **URL prefix** method:

1. Open [Google Search Console](https://search.google.com/search-console) while signed into your Google account.
2. Click **Add property** → **URL prefix** → enter `https://ak4032.github.io`.
3. Choose **HTML tag**.
4. Copy only the `content="..."` value (a long string), not the whole tag.
5. Paste it into `_config.yml` as `google_site_verification: "THAT_STRING"` (uncomment that line) and push to `main`.
6. Wait a minute for GitHub Pages to rebuild, then click **Verify** in Search Console.
7. After it verifies, go to **Sitemaps**, submit `https://ak4032.github.io/sitemap.xml`, then **URL Inspection** → `https://ak4032.github.io/` → **Request indexing**.

If you paste the verification string here, I can drop it into `_config.yml` for you. Indexing can still take days after a successful request.
