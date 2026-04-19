# Design System Document: The Digital Hearth

## 1. Overview & Creative North Star

**Creative North Star: The Artisanal Sanctuary**
This design system rejects the clinical coldness of modern SaaS in favor of "The Artisanal Sanctuary." It is a digital translation of the tactile, rewarding nature of farm management. By blending pixel-perfect nostalgia with high-end editorial layouts, we create an experience that feels both cozy and authoritative.

We break the "template" look through **Intentional Asymmetry**. Like a hand-tilled field, layouts should avoid perfect 50/50 splits. We utilize overlapping elements, where a pixel-textured container might bleed into the margin or a large display heading sits offset from its body text. This creates a "bespoke" feel that suggests the interface was hand-crafted specifically for the user's journey.

## 2. Colors & Surface Philosophy

The palette is a celebration of the harvest: deep forest greens, fertile browns, and the warm glow of a setting sun. 

### The "No-Line" Rule
To maintain a premium feel, **1px solid borders are strictly prohibited for sectioning.** We define boundaries through tonal transitions. Use the relationship between `surface` and `surface-container-low` to distinguish global navigation from content. 

### Surface Hierarchy & Nesting
Depth is achieved through the physical stacking of tones.
*   **Base:** `surface` (#fff5e5) for the widest canvas.
*   **Secondary Zones:** `surface-container-low` (#fdefd2) for large sidebars or secondary content areas.
*   **Interactive Containers:** `surface-container-high` (#f0e1c1) or `surface-container-highest` (#ebdcb9) for cards and modals.
By nesting a `highest` container within a `low` section, you create a "lift" that feels grounded in light and shadow rather than artificial lines.

### The "Glass & Texture" Rule
Standard flat colors lack "soul." 
*   **Signature Textures:** For hero sections, use a subtle dither-style gradient transitioning from `primary` (#256900) to `primary-container` (#99f070). This mimics the texture of light filtering through a canopy.
*   **Pixel-Glassmorphism:** For floating UI (like tooltips or HUD elements), use `surface` with 85% opacity and a high `backdrop-blur`. This allows the "pixel textures" of the background to bleed through, softening the interface.

## 3. Typography: The Chunky Editorial

The typography scale is designed to balance the "chunky" weight of retro gaming with the precision of modern editorial design.

*   **The Hero (Epilogue):** Used for all `display`, `headline`, and `label` tokens. Epilogue’s weight provides the "tactile" feel. High-contrast sizing is key—a `display-lg` (3.5rem) should often sit near a `body-md` to create a dramatic, premium hierarchy.
*   **The Narrative (Be Vietnam Pro):** Used for `body` and `title` tokens. It provides the necessary legibility for complex management data without clashing with the more expressive Epilogue.

**Identity Through Scale:** Use `label-md` in all-caps with generous letter-spacing (0.05em) for category headers to evoke the feeling of a vintage botanical guide.

## 4. Elevation & Depth

We move away from the "shadow-only" paradigm of Material Design, opting for **Tonal Layering**.

*   **The Layering Principle:** Instead of a drop shadow, a "selected" state or a "raised" card is indicated by moving from `surface-container-low` to `surface-container-highest`.
*   **Ambient Shadows:** When a float is required (e.g., a modal), use a diffused shadow: `box-shadow: 0 20px 40px rgba(53, 46, 28, 0.06)`. The color is a tinted version of `on-surface` (#352e1c), ensuring the shadow feels like a natural obstruction of light on wood or paper.
*   **The Ghost Border:** If a container requires a boundary (such as an input field against a similar background), use `outline-variant` (#b7ac94) at **15% opacity**. It should be a whisper of a line, felt rather than seen.

## 5. Components

### Buttons
*   **Primary:** Solid `primary` (#256900) with `on-primary` (#d5ffbb) text. Use `DEFAULT` (0.25rem) rounding to keep the "chunky" feel.
*   **Secondary:** `secondary-container` (#ffc5a5) background. No border.
*   **Tertiary:** No background. Use `primary` text with an underline that is a 2px pixel-dot pattern.

### Input Fields
Avoid the "boxed" look. Use a solid `surface-container-highest` background with a `none` border. On focus, transition the background to `primary-container` and add a 2px bottom-bar in `primary`. This mimics a "filled slot" in a farm inventory.

### Cards & Lists
*   **Rule:** Never use divider lines. 
*   **Spacing:** Use the spacing scale to create "Gutter-less" layouts where sections are separated by shifts in `surface-container` tiers.
*   **Tactile Edge:** For premium cards, apply a hand-crafted pixel-art border asset (using `border-image`) to give the container a custom, "limited-edition" feel.

### The "Inventory" Grid (Special Component)
A custom component for managing data. It uses a rigid 64px square grid with `surface-dim` (#e3d3af) backgrounds for empty slots and `primary-container` for active items. This brings the "farm management" metaphor directly into the UI.

## 6. Do’s and Don’ts

### Do:
*   **Do** embrace white space. Treat it as "fallow ground" that gives the eye rest.
*   **Do** use asymmetrical layouts. Place a "Display-SM" headline at the top-left and the body content slightly offset to the right.
*   **Do** use `primary` and `secondary` sparingly as "vibrant accents" against the neutral warmth of the `surface` colors.

### Don't:
*   **Don't** use 100% black (#000000) for anything. Always use `on-surface` (#352e1c) to maintain the "rustic" warmth.
*   **Don't** use standard 1px borders. If you need a line, use a 2px or 4px "pixel-dotted" line.
*   **Don't** over-round. Stick to the `sm` (0.125rem) and `DEFAULT` (0.25rem) tokens. We want chunky and intentional, not bubbly and generic.