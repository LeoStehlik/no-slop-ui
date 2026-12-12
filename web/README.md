# Publishing the demo

Edit content in `web/`, then run `python3 web/build.py` from the repository root. Commit the generated HTML and sitemap in `site/` with your edits. The stylesheet, JavaScript, interactive queue, screenshots, icon and robots file live directly in `site/`.

Preview with `python3 -m http.server --directory site 8080`. The URLs are relative to the web root. The optional GitHub counter needs the production cache and the link works without it.

Deploy the contents of `site/` recursively. Preserve host verification files at the destination. The sitemap covers the comparison, three examples and guide. The two versions of the mock application stay out of search results.
