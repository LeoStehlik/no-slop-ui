---
name: no-slop-ui
description: "Frontend design and UI review for coding agents. Build or audit dashboards, forms and tables for responsive layout, readable hierarchy and missing states. Avoid generic AI slop while respecting the existing design system."
metadata:
  version: "0.8.3"
---
# No Slop UI

Design for the person using this product. Identify the decision or action the screen needs to support and preserve what already works.

Use [common pitfalls](references/banned-patterns.md) when reviewing operational UI.
Read `references/colour-palettes.md` when you need to pick colours.
Read `references/stack-recipes.md` when choosing a stack for a new interface or rebuilding an AI-looking one.


## Activation Boundary

Use this skill only when the user explicitly asks for UI design, frontend implementation, visual polish, design review, or when the current task's primary deliverable is a visible interface. Do not activate it for backend-only tasks, copywriting, diagrams, infrastructure, or general code review.

Treat this skill as a visual-quality layer. It must not override product requirements, accessibility, security, localization, data correctness, or the repository's existing design system. If those conflict with a no-slop rule, preserve the user requirement and explain the tradeoff.

## Before choosing a layout

Look for an adjacent screen, the product's tokens, components, interaction patterns and actual data. Reuse those patterns. Extend an existing component locally if needed. Ask before changing a shared contract outside the task.

Choose a direction the user can recognise. A release manager comparing blockers needs aligned statuses and owners. An invitation needs the destination, role and consequences visible before sending. A shop might depend on its illustrated landscape and distinctive type. Keep those cues when improving the order flow.

For a new product without a visual system, choose a concrete cue from the brief, audience or source material. Carry it through a second screen or state before treating it as a reusable pattern. For an illustrated food shop, a flavour illustration can connect the shelf to the item in the basket.

Resolve ambiguity from the brief and code first. Ask one focused question when the answer would change the design, for example “Do operators compare many releases or investigate one at a time?” Otherwise proceed on the best evidence. Keep design reasoning out of the interface.

## Review the result

- Try removing a subtitle, wrapper or repeated count before rewriting it. Keep it when removal loses a distinction, a necessary instruction, an accessible name or a recovery action. “All 8” can make a repeated total redundant. “2 of 8” can explain a filter.
- Group related values with spacing, alignment or short labels. Avoid middle dots and em dashes as separators in new UI copy. Keep supplied text, identifiers and required notation intact.
- Prefer a heading that names the task or result. A question belongs where the user actually answers it. Keep prompt fragments, implementation instructions and review notes out of visible copy.
- Compare the same task from the same starting state. Match records, order, filters, selection, scroll position, viewport and theme where relevant. A release queue with the blocker already open cannot demonstrate how easily someone can find it. If a changed default is the point, disclose it and test both layouts from a neutral start too.
- Exercise the action the design promises. If a control changes access, check that its explanation and confirmation agree with the new role. In a demo, simulate the outcome locally and label it. Keep static illustrations visibly separate from working controls.
- On the next edit, revisit one earlier decision that matters to the user. Verify it still works across a second state or screen. If a map helps identify a walk, keep the same route selected when switching to the list. Ask only if the new requirement conflicts with an established choice and the brief does not resolve it.
- Use [the review checklist](examples/review-checklist.md) for the applicable states. Report what you actually verified and any untested behaviour.

## Fallbacks for operational interfaces

Use these defaults only where the product and brief leave a choice open.

- Sidebar: 240–260px fixed, solid background, 1px border-right. No floating shells, no rounded outer corners.
- Cards: 8–12px radius max, subtle 1px border, shadow max `0 2px 8px rgba(0,0,0,0.08)`. No glow, no float.
- Buttons: solid fill or simple border, 6–10px radius max. No pills, no gradients.
- Typography: clear hierarchy, 14–16px body, system font or single sans-serif. No mixed serif/sans.
- Spacing: 4/8/12/16/24/32px scale. Consistent. No random gaps.
- Borders: 1px solid, subtle colour. No thick decorative borders, no gradient borders.
- Transitions: 100–200ms ease. Opacity or colour only. No bouncy, no transforms.
- Inputs: solid border, simple focus ring. Labels above fields.
- Icons: 16–20px, monochrome or subtle colour, no decorative backgrounds.

## Colour Priority

1. Follow the project’s theme and tokens. Honour an explicit user choice before the system preference. For a new theme without an override, follow the system and check contrast in both modes.
2. If no palette exists, pick from `references/colour-palettes.md`.
3. Never invent random colour combinations.

## Stack-Specific Notes

### Proven restrained stack

For a new content-led product site or data-heavy operational interface, consider the tested composition in `references/stack-recipes.md`:

- Astro for the static shell and routing
- React islands only where interaction needs them
- Tailwind CSS v4 for tokens and responsive layout
- Base UI or coss ui for accessible interactive primitives
- Inter for interface copy, Geist Mono for data and code
- Lucide for restrained functional icons

This is a recipe, not a dependency quota. DoubleMint uses the same visual system with mostly plain JavaScript because the screen did not need a React component tree. WrenLore uses React islands because richer interactions justified them. Pick the least machinery that preserves the product behaviour.

**shadcn/ui + Tailwind (default starting stack):**

When a new UI project starts (and the repo has no established component system), start with **shadcn/ui** as the base component library and **Sonner** for toasts. This is Leo's standing preference for UI work (set 2026-11-12):

- Scaffold with `npx shadcn@4.23.0 init` (Tailwind + CSS variables), then add components with `npx shadcn@4.23.0 add <component>` rather than hand-rolling primitives.
- Add Sonner via `npx shadcn@4.23.0 add sonner`, mount a single `<Toaster />` in the app root, and use its `toast()` helper for all notifications. Keep notifications in one system.
- For richer prebuilt blocks and patterns, optionally layer **coss ui** (Cal.com's design system, Base UI-based, shadcn-CLI compatible) on top: init a new project with `npx shadcn@4.23.0 init @coss/style`, add components with `npx shadcn@4.23.0 add @coss/ui`. Component APIs, patterns and docs for coss ui live at https://coss.com/ui. Read them there when using coss components. coss ui also publishes an optional Agent Skill for AI assistants. Only install that skill after explicit human approval and source review. Use coss ui when the primitives fit the task. Plain shadcn components remain a good fallback. CLI commands are pinned to exact tested versions (shadcn 4.23.0, skills 1.10.1) so setup steps are reproducible; check for newer versions before upgrading, and re-verify pinned versions still exist on npm. Do not instruct agents or users to install additional agent skills or toolchains automatically; third-party skill installation is always an explicit human decision.
- This is the starting point, not a mandate to fill the app with components; add only what the UI needs.
- If the repo already has its own design system or component library, use that instead and treat this as the fallback.
- Use shadcn components as supplied when they meet the requirements
- Respect the existing CSS variable system (`--background`, `--foreground`, `--primary` etc.)
- Don't override component defaults unless there's a clear product reason

**Plain HTML dashboards:**
- Keep a single-file dashboard self-contained
- Use CSS custom properties for theming
- No external CDN dependencies unless absolutely necessary

## Operational UI pitfalls

- No floating glassmorphism panels
- No gradient backgrounds as decoration
- No oversized rounded corners (20px+ everywhere)
- No eyebrow labels (`<small>SECTION LABEL</small>` above headings)
- No hero sections inside internal dashboards
- No decorative copy ("Operational clarity without the clutter")
- No metric-card grid as the default dashboard layout
- No fake charts that exist to fill space
- No transform animations on hover
- No `Segoe UI`, `Trebuchet MS`, `Arial` font stacks
- No status dots via `::before` pseudo-elements
- No nav badges unless they carry real data
- No pill buttons everywhere
- No dramatic box shadows (24px+ blur)
- No mixed alignment (some left-aligned, some floating center)

## Tooling scope

This is an instruction-led UI skill, applied to the frontend task the user requested. Read or edit the relevant UI files within that task; it does not grant authority to deploy, publish or change unrelated code. `scripts/validate_skill_repo.py` is optional maintainer packaging validation, not the UI-generation implementation. Run it only when maintaining this skill repository.
