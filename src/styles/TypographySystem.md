This documentation provides a comprehensive overview of the **Typography System v1.0**, a tokenized framework designed for dual-language support (English and Arabic) and responsive precision across all digital interfaces.

---

## 1. System Composition

The system is built on a "Design Token" philosophy, separating raw values from functional application.

- **Primary Font Stack:** Uses `Oswald` for Latin characters and falls back to `Cairo` for Arabic scripts.
- **Weight Scale:** A comprehensive range of nine weights from `Thin (100)` to `Black (900)`.
- **Variable Architecture:** All sizes, line heights, and letter spacings are stored as CSS variables (`--h1-size-d`, etc.) to ensure global consistency.

## 2. Structural Division

The system is divided into three functional categories to balance editorial needs with UI requirements:

| Category          | Purpose                                             | Examples                               |
| ----------------- | --------------------------------------------------- | -------------------------------------- |
| **Headings**      | Large-scale hierarchy for page titles and sections. | `.heading-1` through `.heading-6`      |
| **Editorial**     | Content-heavy blocks, sub-headers, and asides.      | `.body-1`, `.subheading-2`, `.quote-3` |
| **UI Components** | Functional interface elements.                      | `.button`, `.primary-tab`, `.link-1`   |

---

## 3. Visual Hierarchy & Responsive Logic

The hierarchy is strictly maintained across three specific breakpoints: **Desktop ($ \ge 992px$)**, **Tablet ($ \le 991px$)**, and **Mobile ($ \le 576px$)**.

### Heading Hierarchy

Headings utilize high-impact weights to create a strong visual "anchor" for the user.

- **Heading 1:** The hero element, scaling from **96px** on desktop down to **32px** on mobile.
- **Heading 2-3:** Mid-level titles using **Black (900)** and **Extra-Bold (800)** weights respectively.
- **Heading 4-6:** Lower-level titles designed for card headers and sidebar labels.

### Body & Semantic Mapping

To keep the system "DRY" (Don't Repeat Yourself), several classes inherit their dimensions from the Body scale but modify the weight or style:

- **Subheadings:** Inherit `body` sizes but apply **Bold (700)** weights.
- **Quotes:** Inherit `body` sizes but apply an **Italic** font style.
- **Disables:** Inherit `body` sizes, intended for lower-opacity or grayed-out states.

---

## 4. Technical Strategy

The current implementation uses a **Desktop-First** approach with utility classes that explicitly define properties for every screen size.

> **Developer Note:** The system uses the universal selector (`*`) to reset margins and apply the primary font stack globally, ensuring no "flash of unstyled text" or browser-default font interference.

---

## 5. Upcoming Roadmap: Version 2.0

We are currently prepping an architecture upgrade to improve scalability and accessibility.

### Update 1: Migration to SCSS

We will move away from a single flat CSS file to a modular **SCSS** structure.

- **Mixins:** We will replace repetitive media queries with a `@include respond-to(mobile)` mixin.
- **Nesting:** Improved readability by nesting state changes (like `:hover` on links) within the parent token.

### Update 2: Absolute to Relative Units (`rem`)

To comply with modern accessibility standards, we are migrating from `px` to `rem`.

- **Why?** `px` is a fixed unit. If a user increases their browser font size for better visibility, a `px` system stays locked.
- **Formula:** Based on a **16px** base, our `96px` H1 will become `6rem`. This ensures the entire layout scales fluidly based on user preferences.

---