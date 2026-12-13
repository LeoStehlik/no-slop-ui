# no-slop-ui

![Validate](https://github.com/LeoStehlik/no-slop-ui/actions/workflows/validate.yml/badge.svg)

**A frontend design and UI review skill for Codex, Claude Code, OpenClaw and Cursor.**

Use `no-slop-ui` to catch generic AI slop in dashboards, forms and tables. It gives your coding agent concrete design rules and a checklist to show whether the screen works for the person using it.

**[Try the release queue](https://no-slop-ui.dev/compare/)** or [install the skill](#install-the-skill).

Explore the [dashboard](https://no-slop-ui.dev/dashboard-ui-review/), [invite form](https://no-slop-ui.dev/invite-form-design/) and [empty states](https://no-slop-ui.dev/empty-state-design/).

## Before and after

Find the blocked release and its owner. Try the [first draft](https://no-slop-ui.dev/queue.html?before) and the [redesign](https://no-slop-ui.dev/queue.html) with the same eight sample releases.

[![Relay release queue mock app before and after UI review. Three complete cards versus eight rows with review notes.](https://no-slop-ui.dev/comparison.png?v=5)](https://no-slop-ui.dev/compare/)

At 1280 × 800, the first draft shows three complete cards. The redesign shows all eight releases. Neither starts with a release selected. [See the original Show HN redesign and what changed](https://no-slop-ui.dev/hn-feedback/).

For a different kind of task, [choose a walk in the Place17 field guide](https://no-slop-ui.dev/field-guide/). Try switching between the list and the map after selecting a route. These examples include human design decisions and edits.

## Try a UI review

[How to fix generic AI-generated UI in Claude Code and Codex](https://no-slop-ui.dev/fix-ai-generated-ui/) walks through the same review with screenshots and a prompt you can use without installation.

Pick a screen your agent has built. Give it [the rules](SKILL.md) and this prompt.

```text
Review this screen before changing it. What is the user's main task?
Check it at phone, tablet and desktop widths. Flag anything clipped,
any missing state and any decoration that competes with the task.
Use the no-slop-ui checklist. Show the smallest useful fix and give
a PASS, REVISE or ESCALATE verdict with evidence.
```

- [Review checklist](examples/review-checklist.md)
- [Prompts for Codex, Claude Code and Cursor](docs/agent-snippets.md)
- [Local example](#run-the-example-locally)

## Install the skill

Choose one method. Review the [skill](SKILL.md) and [references](references/) before installing.

**[OpenClaw via ClawHub](https://clawhub.ai/leostehlik/skills/no-slop-ui)**

```bash
openclaw skills install @leostehlik/no-slop-ui
```

**[Codex, Claude Code and other supported agents via skills.sh](https://www.skills.sh/leostehlik/no-slop-ui/no-slop-ui)**

Requires Node.js 22.20 or newer. Run this in the project where you want the skill.

```bash
npx skills@1.10.1 add https://github.com/LeoStehlik/no-slop-ui --skill no-slop-ui
```

## Recent Work

See how the rules work in [two shipped interfaces](examples/recent-work.md).

### WrenLore website

The homepage shows the actual wiki editor. A visitor can judge how legible a busy page is before installing anything. [See the layout decisions](examples/recent-work.md#wrenlore-website) or [try editing a page](https://wrenlore.com/demo/?ref=no-slop-ui).

[![WrenLore website](assets/recent-work/wrenlore-website.png)](https://wrenlore.com/)

### DoubleMint pool dashboard

A dense operational interface rebuilt around real mining, network, block, payout and health data. The charts and metrics exist because miners use them.

[![DoubleMint pool dashboard](assets/recent-work/doublemint-overview.png)](https://pool.derogold.online/)

## What It Blocks

- Glassmorphism and frosted panels
- Decorative gradient backgrounds, gradient text, and glow
- Huge rounded cards and floating shells
- Hero sections inside internal dashboards
- Fake metric grids that fill space but do not support the task
- Eyebrow labels and vague SaaS filler copy
- Transform, bounce, scale, or spring hover effects
- One-hue purple/blue-dark palettes that read as generic AI output

Full list: [`references/banned-patterns.md`](references/banned-patterns.md).

## Works With

No Slop UI is framework-agnostic. It is a rule set and review surface, not a component library.

| Surface | Use it how |
| --- | --- |
| Codex | Add `SKILL.md` to repo instructions or the task brief before UI work starts. |
| Claude Code | Add the skill rules to project memory or paste the quick prompt from [`docs/agent-snippets.md`](docs/agent-snippets.md). |
| OpenClaw | Install as a workspace skill and invoke it for frontend implementation or review. |
| Cursor / custom agents | Paste the short guardrail prompt and require the checklist verdict in the final response. |

Frontend stacks it fits: React, Next.js, Vue, Svelte, Tailwind, shadcn/ui, plain HTML/CSS dashboards, and internal tools.

## Tiny Agent Snippets

Copy the relevant snippet from [`docs/agent-snippets.md`](docs/agent-snippets.md):

- Codex repo instruction
- Claude Code project instruction
- OpenClaw skill usage
- Cursor/custom-agent prompt
- Pull-request review prompt

## Review Checklist

Use [`examples/review-checklist.md`](examples/review-checklist.md) after an agent generates or edits UI.

Revise for a hard visual ban or two failed checks. Escalate conflicts with accessibility, product constraints or the existing design system.

## Run the example locally

```bash
git clone https://github.com/LeoStehlik/no-slop-ui.git
cd no-slop-ui
python3 scripts/validate_skill_repo.py
```

Open [examples/before-after.html](examples/before-after.html) in your browser and resize the window. The project validator checks local links and metadata. Use the [review checklist](examples/review-checklist.md) for the interface itself.

## Repository Map

```text
no-slop-ui/
├── SKILL.md                         Core rules and activation boundary
├── references/
│   ├── banned-patterns.md           Full banned list with examples
│   ├── colour-palettes.md           Conservative palettes when no system exists
│   └── stack-recipes.md             Tested stack compositions and selection rules
├── examples/
│   ├── before-after.html            Browser-openable before/after demo
│   ├── recent-work.md               Real WrenLore and DoubleMint implementation notes
│   ├── review-checklist.md          Fast acceptance checklist
│   └── README.md                    Example index
├── docs/
│   ├── agent-snippets.md            Copy-paste setup snippets
│   └── conversion-proof.md          Cards and rows walkthrough
├── assets/
│   ├── no-slop-ui-before-after.svg  Static review queue comparison
│   └── recent-work/                 Screenshots from shipped interfaces
└── scripts/
    └── validate_skill_repo.py       Link and metadata validator
```

## The Standard

Start with the task and a screen that already works in your product. Keep what makes the product recognisable. Ask about a missing decision only if it would change the design.

For a work screen without an established design system, start with the following defaults.

- Stable sidebar or toolbar dimensions
- Clear type hierarchy with normal product-scale text
- Solid surfaces, subtle borders, restrained shadows
- Buttons with 6-10px radius, no gradients, no pills everywhere
- Tables, forms, menus, filters, and tabs that behave like familiar software
- Responsive constraints that stop text and controls from overlapping
- Direct labels and headings that describe the user task

## Share a review

If the checklist caught a real issue, [open an issue](https://github.com/LeoStehlik/no-slop-ui/issues) with the task, viewport and a small, anonymised example. A GitHub star helps other developers find the skill.

## Inspiration

Inspired by [Uncodixfy](https://github.com/cyxzdev/Uncodixfy) by cyxzdev. This version focuses on agent-generated production interfaces.

## License

MIT - see [LICENSE](LICENSE).
