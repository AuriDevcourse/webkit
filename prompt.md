# prompt.md – Target Output Prompt Template

This file is a reference for how the generated style prompt **should generally look**.  
The app will not copy this text 1:1, but should follow this structure and tone.

---

## Example Shape of Generated Prompt

**Title**  
Style System for [Project Name or "New Website"]

**Overall Description (2–4 sentences)**  
Short description of the vibe, e.g.:  
"Use a clean, modern layout with generous white space and a focus on readability. This style system is suitable for a SaaS, startup, or corporate website that wants to feel trustworthy and contemporary."

**1. Colors**

- Primary: [hex] – main action color for buttons, links, and key highlights.
- Secondary: [hex] – supporting color for secondary actions and accents.
- Accent: [hex] – used sparingly for highlights or special elements.
- Background: [hex] – base page background.
- Surface: [hex] – card and section background.
- Text: [hex] – default text color.

Mention whether this is a light or dark design.

**2. Typography**

- Heading font: [Name]. Use for H1–H6.
- Body font: [Name]. Use for all body text and paragraphs.
- Base font size: [16px or similar].
- Heading scale:
  - H1: [size]
  - H2: [size]
  - H3: [size]

Explain that headings should be bold and clearly separated from body text.

**3. Layout & Spacing**

- Page width: [full-width / boxed] with max-width [e.g., 1200px] for content.
- Alignment: [centered / left-aligned] for main content.
- Section spacing: [compact / medium / spacious] with [approx spacing] between sections.

**4. Corners & Radiuses**

- Cards: [e.g., 8px radius].
- Buttons: [e.g., 999px pill radius] or [rounded 12px].
- Inputs: [e.g., 6px radius].

Note that all components should share a consistent radius style.

**5. Shadows & Depth**

- Shadow intensity: [none / soft / medium / strong].
- Where to use shadows:
  - [Examples: cards, modals, hover states].
- If "hover only", explain that default state is flat and shadows appear on hover.

**6. Buttons & Links**

- Primary buttons:
  - Style: [solid / outline / ghost].
  - Background: [primary color] with [hover behavior].
  - Text color: [color].
  - Border radius: [value].
  - Padding: [e.g., 0.75rem 1.5rem].

- Links:
  - Use [primary color] for text.
  - Underline on hover or always (define behavior).

**7. Iconography**

- Icon library: [e.g., Lucide].
- Style: [outline / filled].
- Usage:
  - In navigation.
  - In feature cards.
  - In buttons or CTAs if desired.

**8. Implementation Note**

Add a final instruction to the target AI, for example:

> "Use this style system consistently across all pages and components.  
> Apply the same colors, typography, radiuses, shadows, and button styles to navigation bars, footers, forms, cards, and any other UI elements you generate."

---

The app should **fill this structure with real values** based on the user's choices and adjust the wording to match the selected vibe (e.g., corporate, playful, minimal).
