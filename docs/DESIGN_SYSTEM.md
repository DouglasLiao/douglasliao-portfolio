# Design system

Minimal and editorial: a technical engineer's site, not a SaaS landing page.

## Tokens (`src/styles/index.css`)

Components use only semantic Tailwind colours mapped to CSS variables:

| Token                        | Use                   | Light                | Dark                 |
| ---------------------------- | --------------------- | -------------------- | -------------------- |
| `bg`                         | page                  | `#ffffff`            | `#17181a`            |
| `surface`, `surface-2`       | panels, active states | `#f6f6f4`, `#eeeeeb` | `#1f2023`, `#27292d` |
| `line`, `line-strong`        | borders               | `#e2e2de`, `#c9c9c3` | `#303237`, `#44474e` |
| `fg`                         | text                  | `#18181a`            | `#ececea`            |
| `muted`                      | secondary text        | `#55555c`            | `#a6a7ad`            |
| `accent`                     | links, eyebrow labels | `#1f5f8b`            | `#7fb6dc`            |
| `ok`, `info`, `warn`, `plan` | evidence badges       |                      |                      |

Contrast of every text token against `bg` and `surface` was computed against WCAG 2.x: the minimum
is 5.9:1 (light) and 6.8:1 (dark), above the 4.5:1 AA threshold.

## Typography

- Headings: system serif stack (`Iowan Old Style`, `Palatino`, `Charter`, `Georgia`).
- Body: system sans stack. Code and technology names: system mono stack.
- No web fonts are downloaded. Sizes use `clamp()` for fluid scaling.

## Components

| Component               | File                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header, mobile menu     | `components/navigation/Header.tsx`                                                                                                                            |
| Language selector       | `components/navigation/LanguageSelector.tsx`                                                                                                                  |
| Theme toggle            | `components/navigation/ThemeToggle.tsx`                                                                                                                       |
| Section + title         | `components/ui/Section.tsx`                                                                                                                                   |
| Technology badge        | `components/ui/Badge.tsx`                                                                                                                                     |
| Evidence badge          | `components/ui/EvidenceBadge.tsx` (symbol + text; colour is never the only signal)                                                                            |
| Project card            | `components/projects/ProjectCard.tsx`                                                                                                                         |
| Architecture diagram    | `components/projects/ArchitectureDiagram.tsx` (HTML, not an image: a numbered grid from 640 px, an arrowed list on phones; planned steps have dashed borders) |
| System map (React Flow) | `components/projects/SystemMapFigure.tsx` + `SystemFlowCanvas.tsx`: solid = sync, dashed = async, faded dashed box = planned; icon by node kind               |
| Status list             | `components/projects/StatusList.tsx`                                                                                                                          |
| Experience entry        | `sections/Experience.tsx`                                                                                                                                     |
| Footer                  | `components/layout/Footer.tsx`                                                                                                                                |

## Motion

Only colour transitions and a 2 px arrow nudge on hover. No entrance animations or parallax.
`prefers-reduced-motion: reduce` disables transitions and smooth scrolling.

## Breakpoints

Mobile first. `md` (768 px) switches to the desktop navigation and two-column grids; `lg` (1024 px)
adds the three-column project grid, the case-study table of contents and horizontal diagrams.
E2E tests assert no horizontal overflow on desktop and on a Pixel 7 viewport.
