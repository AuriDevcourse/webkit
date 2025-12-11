# Components – Style Kit Generator

## High-Level Components

1. **`AppShell`**
   - Layout: split screen (left controls, right preview).
   - Handles global theme state provider.

2. **`ThemeProvider` / `useThemeConfig`**
   - Stores current style configuration:
     - Colors, typography, layout, radiuses, shadows, icons, buttons, vibe.
   - Provides getters/setters to other components.

3. **Left Panel Components (Controls)**

   3.1 `SidebarPanel`
   - Contains all control sections.
   - Uses scrollable content area if content is long.

   3.2 `ColorsSection`
   - Inputs for:
     - Primary, Secondary, Accent
     - Background, Surface, Text
   - Color pickers + hex text inputs.

   3.3 `TypographySection`
   - Selects for:
     - Heading font
     - Body font
     - Base font size
     - Heading scale presets (e.g., "standard", "large", etc.)

   3.4 `LayoutSection`
   - Options for:
     - Page width (full vs boxed)
     - Max width (slider or select)
     - Section spacing (compact/medium/spacious)
     - Alignment (left/center)

   3.5 `CornersSection`
   - Options for card/button/input radius (radio or slider).
   - Predefined labels (Sharp, Subtle, Rounded, Pill).

   3.6 `ShadowsSection`
   - Shadow intensity selection.
   - Toggle for "hover only" shadows.

   3.7 `ButtonsSection`
   - Button style (solid/outline/ghost).
   - Shape (sharp/soft/pill).
   - Hover behavior (darken/lighten/shadow).

   3.8 `IconsSection`
   - Icon library select.
   - Icon style (outline/filled).
   - Short description of usage.

   3.9 `MetaSection`
   - Overall vibe (select: Corporate, Startup, Playful, Minimal, Editorial).
   - Optional project name field.

   3.10 `ExportSection`
   - **"Generate Style Prompt"** button.
   - Shows a dialog or panel with generated text.
   - "Copy to clipboard" button.

4. **Right Panel Components (Preview)**

   4.1 `PreviewCanvas`
   - Parent container for visual preview.

   4.2 `PreviewNavbar`
   4.3 `PreviewHero`
   4.4 `PreviewFeaturesGrid`
   4.5 `PreviewStatsOrTestimonial`
   4.6 `PreviewFooter`

   - All of these consume the theme config to style themselves.

5. **Utility / Logic Components**

   5.1 `PromptGenerator`
   - Pure function or small module that:
     - Takes the theme config.
     - Returns a string following the structure in `requirements.md` (Generated Prompt Specification).

   5.2 `CopyButton`
   - Generic copy-to-clipboard logic.

## Notes

- Keep each section small and focused.
- Use TypeScript types for the theme configuration to avoid inconsistent values.
- It should be straightforward to:
  - Add new sections.
  - Extend the theme config and prompt generator later.
