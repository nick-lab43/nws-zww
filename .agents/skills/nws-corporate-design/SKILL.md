---
name: nws-corporate-design
description: Design and implement consistent, professional pages for the Next Web Solutions website. Use when changing NWS page layouts, components, styling, responsive behavior, or motion.
---

# NWS Corporate Design Skill

## Brand direction

Build a credible Zimbabwean technology consultancy identity: precise, capable, practical, and established. Do not make the site look like a generic dark SaaS dashboard.

- Keep the existing NWS green identity. Primary accent: `#00C26E`; deeper green: `#087A4B`.
- Use charcoal and near-black as brand anchors, but balance them with restrained white and pale-grey editorial sections.
- Primary text on dark surfaces: `#F5F5F5`; secondary: `#B5B5B5`.
- On light surfaces use ink `#17231D`, muted ink `#5F6D65`, paper `#F7F9F8`, and borders `#DCE5DF`.
- Use Inter for body copy and Barlow for headings.
- Use borders, alignment, spacing, and clear hierarchy before adding decoration.
- Blueprint grid details are optional accents. Keep contrast low and use them sparingly.
- Prefer authentic technology, workplace, infrastructure, and business imagery over abstract stock gradients.

## Layout rules

- Use the existing `container-nws`, `section-spacing`, and shared layout components.
- Give each page one clear primary heading and one dominant next action.
- Use short section introductions and consistent section heading patterns.
- Use editorial cards with clear borders and restrained hover states; avoid excessive glass panels and floating pills.
- Alternate dark and light sections when it improves hierarchy. Do not force every section into a new visual treatment.
- Keep content widths readable and layouts responsive from mobile upward.
- Preserve existing route structure and reusable components unless a change is necessary.

## Components and implementation

- Reuse `SectionHeader`, `ScrollReveal`, `HeroVisuals`, layout components, and existing UI primitives before creating new variants.
- Put repeated visual decisions into shared tokens or component classes, not page-specific duplicated styles.
- Use semantic HTML, correctly associated form labels, visible keyboard focus, and meaningful link text.
- Buttons must perform the action their label promises. Never show a success state for a form that has not reached a real receiving endpoint.
- Keep contact details and business claims factual; do not invent client logos, testimonials, statistics, addresses, or service guarantees.

## Motion and accessibility

- Keep GSAP motion restrained: short reveal, subtle translation, and no motion that delays access to content.
- Respect `prefers-reduced-motion`. Content must remain visible when motion is disabled.
- Scope GSAP work with `gsap.context()` and revert it during cleanup.
- Maintain readable contrast, keyboard operation, focus visibility, and responsive touch targets.

## Quality checks

Before finishing:
1. Run the production build and lint checks.
2. Check mobile, tablet, and desktop layouts.
3. Verify all navigation and CTA destinations.
4. Test forms and state messages; distinguish local validation, email-client handoff, and successful server submission.
5. Check reduced-motion behavior and keyboard focus.
6. Avoid unrelated dependencies, architecture changes, and decorative complexity.
