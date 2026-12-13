# No Slop UI Review Checklist

Apply the checks relevant to this surface. Record untested behaviour separately. Use the visual defaults for operational screens where the project leaves the choice open.

## Product Fit

- [ ] The design follows the product’s existing components and preserves cues that help people recognise and use it.
- [ ] Both versions start with the same data, ordering, filters, selection, scroll position and viewport. State any deliberate difference and its effect on the task.
- [ ] A previously approved visual cue or interaction survives the latest change. Check another state, such as a filter, a role change or a switch from map to list.
- [ ] The first screen is the actual product experience, not a marketing hero unless the task explicitly asked for a landing page.
- [ ] The layout helps the user's real workflow: scan, compare, edit, decide, or navigate.
- [ ] The UI does not invent decorative metrics, charts, badges, or activity just to fill space.
- [ ] The screen would still make sense with real production data, empty states, and long labels.

## Layout

- [ ] Dashboards use dense, scannable structure instead of oversized decorative cards.
- [ ] Sidebars and toolbars have stable dimensions and do not float inside decorative shells.
- [ ] Cards are used only for repeated items, modals, or genuinely framed tools.
- [ ] Each nested group communicates a distinct scope or action.
- [ ] Check the rendered rows with short and long labels. Status icons share an edge, initials sit centrally and text baselines line up.
- [ ] Mobile and desktop views have explicit responsive constraints; text does not overlap or resize the layout awkwardly.

## Components

- [ ] Try the main action and a recovery path. Check the visible result and the underlying state. Simulated actions are labelled and have no external effects.
- [ ] Buttons use familiar icons where appropriate and avoid pill styling by default.
- [ ] Tables, forms, filters, tabs, and menus use normal product patterns rather than novelty styling.
- [ ] Inputs have visible labels, ordinary borders, and predictable focus states.
- [ ] A vertical swipe starting on a horizontal control still scrolls the page. Test intentional adjustment by touch and keyboard as well.
- [ ] Loading, disabled, active, selected, empty, and error states preserve stable dimensions.

## Visual Style

- [ ] No glassmorphism, decorative gradients, gradient text, glow, or floating background blobs.
- [ ] Border radius stays restrained: usually 6-10px for controls and 8px or less for cards unless the existing design system says otherwise.
- [ ] Typography uses clear hierarchy without hero-scale type inside compact UI surfaces.
- [ ] Supported themes respect the user’s choice and system fallback. Text, controls and focus remain visible in each.
- [ ] Shadows are subtle; no large blur shadows, coloured glow, or floating-panel drama.

## Motion

- [ ] Hover states are subtle: color, border, or shadow changes only.
- [ ] No transform, bounce, spring, scale, slide, or parallax effects unless the product domain truly needs them.
- [ ] Loading states preserve layout dimensions.

## Copy

- [ ] Related links and metadata stay distinct when the line wraps. New interface copy uses spacing or labels in place of middle dots and em dashes.
- [ ] The title describes the task or result. Questions ask for real input.
- [ ] Remove prompt fragments, repeated headings and totals that add no information. Verify filtered, empty and failed states still make sense.
- [ ] Required guidance, field labels, permissions, warnings and accessible names survive the edit.
- [ ] No eyebrow-label plus headline pattern.
- [ ] No vague SaaS filler such as clarity, command center, unlock productivity, seamless, or supercharge unless it is real product language.
- [ ] Button text names the action and still fits at mobile widths.

## Verdict

- **PASS** when the task works and the applicable checks have evidence.
- **REVISE** when a relevant check fails or a critical interaction remains unverified. Name the smallest change or test needed.
- **ESCALATE** only when a consequential product decision cannot be resolved from the brief or project. Ask about that decision and preserve existing behaviour in the meantime.
