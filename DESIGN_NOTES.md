# Design notes: v4 (recruiter-first)

Goal: a recruiter gets the current role, degree, core stack, career history and
resume from the first desktop screen, and never has to hover to find anything.

## Structure
Header (always shows the resume button), hero with key facts and a career
timeline, then Experience, Projects, Skills, Education, Contact.

- **Career timeline** (`CareerTimeline.jsx`) is the one signature element. Bars
  are drawn to scale from `src/data/experience.js`, and the axis extends itself
  each year. The degree bar fades at both ends because only its years are known.
- **Projects** have two tiers. `featured: true` projects show in full; the rest
  are compact cards with their feature list behind a "Key features" toggle.
- **Images are optional.** `vite.config.js` lists the images in `public/`, and
  missing ones are left out instead of showing a placeholder.

## Colour
| Token | Hex | Use |
|---|---|---|
| `ground` | `#10272B` | page background, deep petrol |
| `raised` | `#17343A` | alternating bands and cards |
| `line` | `#31545A` | dividers, timeline grid |
| `ink` | `#F1F5F2` | main text |
| `muted` | `#B3C7C6` | secondary text |
| `apricot` | `#FFB380` | work, links, actions |
| `mint` | `#8FD6BD` | education |

## Type
Bricolage Grotesque for headings, Atkinson Hyperlegible Next for everything else.

## Motion
The timeline bars grow once on load. Nothing else moves by itself, and
`prefers-reduced-motion` turns that off.
