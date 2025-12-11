# Requirements – Style Kit Generator

## 1. Functional Requirements

### 1.1 Layout

- The app uses a **split-screen layout**:
  - **Left panel (~35–40% width):** Controls (form-style UI).
  - **Right panel (~60–65% width):** Live preview.
- On smaller screens:
  - Controls stack on top.
  - Preview moves below.

### 1.2 Style Controls (Left Panel)

The left panel must allow me to set:

1. **Color palette**
   - Primary color
   - Secondary color
   - Accent color
   - Background color
   - Surface / Card background color
   - Text color (for dark/ light themes)
   - Optional: Neutral / gray scale (e.g., 3–5 shades)

2. **Typography**
   - Heading font family (e.g., "Inter", "Archivo", etc.)
   - Body font family
   - Base font size (e.g., 16px)
   - Heading scale (e.g., H1–H6 preset sizes)
   - Font weight preferences (normal / medium / bold)

3. **Layout & grid**
   - Page width:
     - Full-width
     - Boxed (with max-width, e.g., 1200px)
   - Content alignment:
     - Left-aligned
     - Centered
   - Section vertical spacing:
     - Compact / Medium / Spacious

4. **Corners & radiuses**
   - Border radius scale:
     - Sharp (0–2px)
     - Subtle (4–8px)
     - Rounded (12–16px)
     - Very rounded / pill (20+px)
   - Apply to:
     - Cards
     - Buttons
     - Inputs

5. **Shadows & depth**
   - Shadow intensity:
     - None (flat)
     - Soft
     - Medium
     - Strong
   - Option for "only hover shadows" (flat by default, shadow on hover).

6. **Iconography**
   - Icon library preference (e.g., Lucide, Heroicons, Phosphor).
   - Style:
     - Outline
     - Filled
     - Minimal / thin

7. **Buttons**
   - Button style:
     - Solid
     - Outline
     - Ghost
   - Button shape:
     - Sharp / Soft / Pill
   - Hover behavior:
     - Darken
     - Lighten
     - Add shadow

8. **Extras**
   - Section dividers (yes/no, subtle lines).
   - Card style: flat vs elevated.
   - Overall "vibe" labels (for generated prompt wording), e.g.:
     - Corporate / Startup / Playful / Minimal / Editorial.

### 1.3 Live Preview (Right Panel)

- The right side shows a **sample landing page** that updates as I change settings.
- The preview should include:
  - Navbar (logo text + a few links + CTA button)
  - Hero section (headline, subtext, primary/secondary buttons)
  - Card grid (3 feature cards with icon, title, text)
  - Simple stats or testimonial block
  - Footer

- All elements must use the **selected style settings**:
  - Colors, fonts, radiuses, shadows.
  - Buttons and cards match the chosen style.

### 1.4 Generate Prompt / Export

- There is a **primary button**: `"Generate Style Prompt"`.
- When clicked, it:
  - Collects all current selections.
  - Creates a large text prompt in a `<textarea>` or output area.
  - Provides a **Copy to clipboard** button.

- Optional future (nice-to-have, not required for first version):
  - Download as `.md` file.
  - Download as `.zip` containing basic `.md` files.

---

## 2. Generated Prompt Specification

The generated text should be structured and easy to paste into another AI.

### 2.1 Structure

The prompt should follow this structure:

1. **Title**
   - `Style System for [Project Name or “New Website”]`

2. **Overall description**
   - 2–4 sentences describing the overall vibe, e.g.:
     - "Clean, minimal layout with a focus on readability and subtle depth. Suitable for a modern SaaS or corporate website."

3. **Color system**
   - Primary, Secondary, Accent
   - Background, Surface, Text
   - Any relevant notes: dark-on-light vs light-on-dark.

4. **Typography**
   - Heading font + usage
   - Body font + usage
   - Base font size
   - Notes on heading hierarchy (H1–H3 at least).

5. **Layout & spacing**
   - Page width (full/boxed, max-width in px)
   - Section spacing (compact/medium/spacious)
   - Alignment rules (centered vs left).

6. **Corners & radiuses**
   - Specific radius values (e.g., 4px cards, 999px pill buttons).
   - Consistency rules (e.g., all cards share same radius).

7. **Shadows & depth**
   - Shadow style (none/soft/medium/strong).
   - Where to use shadows (cards, modals, hover only).

8. **Buttons & links**
   - Primary button style (solid/outline/ghost).
   - Hover behavior.
   - Border radius and padding guidelines.

9. **Iconography**
   - Icon library name and style (outline / filled).
   - Where icons are used (navigation, features, buttons).

10. **Implementation note**
   - Instructions to the AI:
     - "Apply this style system consistently to all pages, components, and states. Use it as a design system, not just for the homepage."

### 2.2 Tone

- Use **clear, direct B2-level English**.
- No unnecessary fluff, but still human-readable.
- Example phrasing:  
  - "Use a clean, spacious layout with generous white space."  
  - "Cards have slightly rounded corners and a soft shadow to separate them from the background."

---

## 3. Non-Functional Requirements

- The app must:
  - Be responsive and usable on desktop and tablet.
  - Keep code modular, as defined in `components.md`.
  - Be easy to extend with new controls later.

- Performance:
  - Live preview should update instantly when controls change.
  - No heavy or unnecessary dependencies.

---

## 4. Future Ideas (Not Required in v1)

- Save and load style presets.
- Export pre-filled `.md` files:
  - `styles.md` for a target project.
  - `requirements.md` snippet.
- Dark mode for the tool itself.
