# Unreleased

## Skill behaviour

- Prefer layout and meaningful labels to strings of metadata separated by middle dots or em dashes. Apply that check to new UI copy and the README. Based on [vibebingo’s feedback on HN](https://news.ycombinator.com/item?id=50873607).
- Compare the same starting state and test the controls that demonstrate the change. The release queue review exposed a preselected answer. Thanks to [docheinestages](https://news.ycombinator.com/item?id=50869810) and [mkgiga](https://news.ycombinator.com/item?id=50872631) on HN for questioning what the example showed.
- Recheck a useful visual cue or interaction after the next edit. The field guide keeps a walk selected across layouts. Inspired by [jjcm’s feedback on iteration](https://news.ycombinator.com/item?id=50873736) and [VladVladikoff on design direction](https://news.ycombinator.com/item?id=50872976) on HN.

- Start with the task and a neighbouring screen. Reuse the product’s components and keep distinctive design choices that help the task. Ask when the missing decision would change the design. Inspired by [Brajeshwar](https://news.ycombinator.com/item?id=50872430), [jjcm](https://news.ycombinator.com/item?id=50870639) and [VladVladikoff](https://news.ycombinator.com/item?id=50872976) on HN.
- Check what a heading, count or container adds before rewriting it. Keep useful distinctions like filtered results and access permissions. Thanks to [mkgiga](https://news.ycombinator.com/item?id=50872631), [alehlopeh](https://news.ycombinator.com/item?id=50871081), [docheinestages](https://news.ycombinator.com/item?id=50869810) and [snissn](https://news.ycombinator.com/item?id=50871444) on HN.
- Check alignment in the rendered screen, follow theme preferences and test scrolling across interactive controls. Based on feedback from [VladVladikoff](https://news.ycombinator.com/item?id=50872976), [jasonm23](https://news.ycombinator.com/item?id=50872442) and [hashmap](https://news.ycombinator.com/item?id=50870880) on HN.

## Documentation and examples

- Refresh the cached README image and give the reader a task. Thanks to [mkgiga on HN](https://news.ycombinator.com/item?id=50872631), [docheinestages on HN](https://news.ycombinator.com/item?id=50869810) and [snissn on HN](https://news.ycombinator.com/item?id=50871444).
- Compare the same three reviews as cards and rows. Remove commentary inside the mock interface, the inactive button and the unsupported claim about conversion. Based on feedback from [alehlopeh on HN](https://news.ycombinator.com/item?id=50871081) and [mkgiga on HN](https://news.ycombinator.com/item?id=50872631).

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

