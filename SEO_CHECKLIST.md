# Redwood SEO checklist

## Add or update a page

- Give each indexable page one clear H1, useful introductory text and a unique search intent. Keep the page reachable from another public page using a normal link.
- Register its real path, title, description and preview in `lib/seo.ts`. Export `metadataFor(page)` and render `PageSchema`. For a new standalone page, include it in `pages`. If a destination is just a section, link its existing fragment instead.
- Keep canonical URLs on `https://theredwoodschool.com`. Preserve existing paths. Redirect retired paths permanently to a real equivalent, and remove them from the sitemap.
- Check desktop and mobile layouts, keyboard access, accessible names and reduced-motion behavior. Use empty alt text for decorative images, meaningful alt text for informative images and intrinsic dimensions or a reserved aspect ratio.
- Use an existing branded preview or register a unique `/share/` key. Social cards should be 1200 × 630 PNGs with descriptive alt text. Preload only the measured, above-the-fold image when justified.

## Publish a course

- Add its real page and shared program record with the public course name, audience, duration, description, topics, tuition and canonical href. The sitemap, AI directory and home course list consume that record.
- Reuse `coursePage(program)` and `PageSchema`. Ensure the route exposes the curriculum and tuition anchors and choose accurate prerequisites, delivery mode and any precise ISO duration. Review the course schema when adding a new audience or delivery method.
- Put the official 1200 × 630 preview at the course’s existing Open Graph image location. Link to related courses and published guides. Keep offers and delivery information consistent with the page.

## Publish an article

- In `lib/data/blog.ts`, give the article a unique kebab-case slug, topic, title, accurate summary, introduction, meaningful featured-image alt text and sections. Use `searchDescription` for a more informative search snippet where helpful.
- Use `status: "draft"` during editing. Existing entries default to published. Draft filtering governs static article paths, metadata, related articles, previews and sitemap entries. When retiring a previously linked guide, update any curated navigation link.
- Supply `author`, `publishedAt` and `updatedAt` only from verified editorial records. Use ISO dates with a timezone when a time is known. Record a revision only after meaningful changes. Never substitute the build date.
- Confirm the blog catalog, article links, preview, structured data and sitemap all point to the same article. Dates and bylines that are provided must also be visible to readers.

## Before release

1. Run `npm ci`, `npm run build` and `npm run seo:check`. The final command starts and stops its own loopback production server. Use `npm run seo:check -- --inventory` to print the updated inventory for the report.
2. Review the rendered HTML, canonical, social preview PNG, alt text, breadcrumbs and schema. Test a missing URL and a missing article for real 404 responses. Confirm blog search results are noindex and still crawlable.
3. Test the homepage, a course, blog article, FAQs and Legal Center on a narrow viewport and with keyboard navigation. Confirm optional trackers stay off with no consent. Rerun a mobile Lighthouse audit after changing the hero, fonts, major dependencies or navigation.
4. Check `/sitemap.xml`, `/robots.txt` and `/llms.txt`. Keep CSS, JavaScript and public images crawlable. Change AI training rules only when Redwood makes an explicit policy decision.
5. After deployment run `npm run seo:check -- https://theredwoodschool.com`. Check the final hostname and use Search Console URL Inspection to compare selected and declared canonicals. Submit the sitemap and record deployed and field results when available.
