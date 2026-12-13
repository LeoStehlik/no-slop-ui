# Unreleased

## Website updates from [Show HN](https://news.ycombinator.com/item?id=50865101)

- [splittydev](https://news.ycombinator.com/item?id=50869792) asked how to choose between No Slop UI and Taste Skill. That prompted the [blind comparison](https://no-slop-ui.dev/comparisons/taste-skill/) and the guide to where each skill fits.
- [crazygringo](https://news.ycombinator.com/item?id=50870951) asked why anyone would install a skill when a short prompt could do the job. The [homepage](https://no-slop-ui.dev/#why) now explains which corrections I kept repeating across projects.
- [pakeha](https://news.ycombinator.com/item?id=50870078) and [rco8786](https://news.ycombinator.com/item?id=50870236) called out the generic copy on the site. I rewrote the introduction and examples in my own voice.
- [docheinestages](https://news.ycombinator.com/item?id=50869810) spotted a repeated count in the release queue. The [redesign](https://no-slop-ui.dev/queue.html) keeps the total on the filter and shows a separate result count only when the list narrows.
- [hashmap](https://news.ycombinator.com/item?id=50870880) reported that scrolling on a phone moved the [comparison slider](https://no-slop-ui.dev/compare/). It now waits for a sideways drag. A regression test covers both pages.

# 0.8.3

- Move the website, templates and deployment files out of the skill repository. The README links to the live comparison. Skill instructions are unchanged.

# 0.8.2

- Pin the optional skills.sh installer to version 1.10.1 in the README and demo. Document the required Node.js version.

# 0.8.1

- Lead with the dashboard comparison, a UI review prompt and install commands for ClawHub and skills.sh.
- Fix clipped table columns and toolbar controls in the local example on narrow screens.
- Clarify the frontend design and UI review description. The activation rules are unchanged.

# 0.8.0

- Add a proven Astro, React-islands, Tailwind v4, Base UI/coss, Inter, Geist and Lucide stack recipe with selection rules.
- Add real shipped-work screenshots and implementation notes for the WrenLore website and DoubleMint mining dashboard.
- Clarify that the stack is composable: use React only where interaction earns it and keep plain JavaScript screens plain.

# 0.3.1

- Clarify instruction-led behaviour, maintainer-tool scope and example/activation boundaries after ClawHub review.

