# Plan – Implementation Steps

## Phase 1 – Setup

1. Create Vite + React + TypeScript project.
2. Install and configure:
   - Tailwind CSS
   - shadcn/ui
   - lucide-react
3. Create basic `AppShell` with a simple split layout:
   - Placeholder for "Controls" on the left.
   - Placeholder for "Preview" on the right.

## Phase 2 – Theme State

4. Define TypeScript types for `ThemeConfig`:
   - Colors, typography, layout, radiuses, shadows, buttons, icons, vibe.
5. Implement a `ThemeProvider` or `useThemeConfig` hook:
   - Holds the current theme.
   - Provides functions to update values from controls.

## Phase 3 – Controls (Left Panel)

6. Implement `SidebarPanel` structure.
7. Add `ColorsSection` controls and connect them to `ThemeConfig`.
8. Add `TypographySection` and connect it.
9. Add `LayoutSection`.
10. Add `CornersSection`.
11. Add `ShadowsSection`.
12. Add `ButtonsSection`.
13. Add `IconsSection`.
14. Add `MetaSection`.

At this point, the theme config can be fully edited through the UI.

## Phase 4 – Live Preview (Right Panel)

15. Create `PreviewCanvas` with a simple layout.
16. Implement:
    - `PreviewNavbar`
    - `PreviewHero`
    - `PreviewFeaturesGrid`
    - `PreviewStatsOrTestimonial`
    - `PreviewFooter`
17. Connect each preview component to `ThemeConfig`:
    - Colors, fonts, radiuses, shadows, button styles, etc.
18. Adjust Tailwind class generation or conditional classes to reflect theme changes.

## Phase 5 – Prompt Generation

19. Implement `PromptGenerator` module:
    - Accepts `ThemeConfig`.
    - Returns a formatted string following `requirements.md` "Generated Prompt Specification".
20. Create `ExportSection` UI:
    - Button: "Generate Style Prompt".
    - Modal or panel showing the generated string in a textarea.
    - Copy-to-clipboard button.

## Phase 6 – Polish

21. Improve spacing, headings, and visual grouping in the left panel.
22. Add subtle animations or transitions (optional).
23. Test responsiveness:
    - Desktop
    - Tablet
    - Narrow window

## Phase 7 – Future (Optional, not required now)

24. Add "Save preset" / "Load preset".
25. Add export of `.md` files instead of just text.
26. Consider adding dark mode for the tool itself.
