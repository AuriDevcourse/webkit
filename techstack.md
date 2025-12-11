# Tech Stack – Style Kit Generator

## Core

- **Framework:** React with Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** lucide-react

### Reasons

- **React + Vite + TypeScript**
  - Fast dev environment.
  - Type safety for theme configuration state.
  - Easy to export as a static site if needed.

- **Tailwind CSS**
  - Quick styling with utility classes.
  - Easy to map chosen design tokens (colors, radiuses, spacing) to classes.
  - Works nicely with shadcn/ui.

- **shadcn/ui**
  - Clean, modern components (sidebar layout, inputs, sliders, buttons, etc.).
  - Easy to adapt to our own tokens.

- **lucide-react**
  - Simple, clean outline icons.
  - Fits a modern tool aesthetic.

## Project Structure (high-level)

- `src/`
  - `components/`
  - `features/theme/`
  - `pages/` or `App.tsx`
  - `lib/` for helpers (e.g. prompt generation)
  - `types/` for theme and config types

The code structure will be detailed in `components.md` and `plan.md`.
