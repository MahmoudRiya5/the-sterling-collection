This `ColorSystem.css` file defines a highly structured, **atomic design-inspired** color architecture. It utilizes CSS Custom Properties (variables) and the HSL (Hue, Saturation, Lightness) color model to create a scalable and maintainable theme engine.

By breaking colors down into their core components before assembling them into functional tokens, the system ensures visual consistency across the entire UI.

---

## 🏗️ System Hierarchy & Divisions

The file is organized into a four-tier hierarchy, moving from abstract values to specific UI implementations:

### 1. The Primitives (Core Values)

At the top level, the system defines the "DNA" of the colors.

- **Hue Values:** Defines the mathematical degree on the color wheel for 13 distinct color families (e.g., `--hue-teal: 180`).
- **Saturation:** Sets a uniform vibrancy (mostly **70%**) for all colors to ensure they feel like they belong to the same family.
- **Lightness Scale:** A 12-step scale ranging from `--lightness-50l` (**98%**) down to `--lightness-50d` (**2%**).
- _Note:_ The `l` and `d` suffixes likely represent "Light" and "Dark" steps, providing a balanced ramp for both themes.

### 2. Root Palettes (The Master Library)

These variables combine the Primitives into actual HSL colors.

- **Naming Convention:** `--[color]-[step][theme]`.
- **Example:** `--red-10l` is the light-leaning red, while `--red-10d` is the dark-leaning red.
- This section generates full monochromatic ramps for every hue defined in the Primitives.

### 3. Identity & Alias Tokens

This layer maps the Root Palettes to their brand roles.

- **Primary & Accent:** Currently, both are mapped to the **Neutral** palette. This acts as a "config" layer—if you want to change the brand's primary color from neutral to blue, you only need to update these aliases.
- **Mapping Logic:** It maps specific lightness steps to functional roles (e.g., `--accent-10l` pulls from `--neutral-30d`).

### 4. Basics & Semantic Tokens (Functional Layer)

The final tier is where colors are assigned to specific UI elements:

- **Basics:** Dedicated tokens for `backgrounds`, `borders`, `text`, and `icons`.
- **Text Hierarchy:** Specific tokens for `heading`, `subheading`, `body-1` through `body-3`, and `quotes`.
- **Semantics:** Maps colors to meaning (e.g., `--error` is mapped to `--red`, `--success` to `--green`).

---

## 🎨 Token Application Table

| Category       | Mapping Source                   | Purpose                                                |
| -------------- | -------------------------------- | ------------------------------------------------------ |
| **Identity**   | Neutral Palette                  | Defines the brand's core look.                         |
| **Semantic**   | Red, Yellow, Green, Blue, Purple | Communicates status (Error, Success, etc.).            |
| **Typography** | Identity Tokens                  | Ensures text contrast across levels (H1 vs Body).      |
| **Icons**      | Text Tokens                      | Keeps icons perfectly synced with their adjacent text. |

---

## 🚀 Upcoming Updates: SCSS Migration

Moving this system to **SCSS** will significantly optimize the architecture. The current file is highly repetitive; with SCSS, we can implement:

1. **Maps & Loops:** Instead of manually writing 12 lines for every color, we can use `@each` loops to generate the entire palette from a single map.
2. **Functions:** We can create a `color-level()` function to programmatically handle lightness shifts.
3. **Mixins:** Standardize UI patterns (like a "Button" or "Card") by passing the semantic token into a mixin.
4. **Better Organization:** Splitting the primitives, aliases, and components into separate partial files (e.g., `_variables.scss`, `_colors.scss`) for better readability.