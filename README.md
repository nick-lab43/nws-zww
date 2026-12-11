# Next Web Solutions (NWS)

Corporate website for Next Web Solutions, a Zimbabwe-focused technology and IT services provider.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 3
- React Router 7
- GSAP + ScrollTrigger
- Radix UI and Lucide React

## Development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

```
src/
  components/
    layout/       Shared navigation, footer, and page layout
    shared/       Reusable section, hero, and motion components
    ui/           Shared interface primitives
  hooks/          Shared React hooks
  lib/            Utilities and shared configuration
  pages/          Route-level pages
```

## Design system

The NWS visual system retains the green brand identity and dark surfaces while using restrained light editorial sections for hierarchy and readability. Inter is used for body text and Barlow for headings. Shared tokens and layout utilities live in `src/index.css`.

The implementation rules for future UI work are documented in `.agents/skills/nws-corporate-design/SKILL.md`.

## Contact form behavior

The contact form currently prepares an email in the visitor's default email application. It does not submit to a server or store enquiries. Configure a real receiving endpoint before describing submissions as received.
