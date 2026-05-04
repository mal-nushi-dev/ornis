# Ornis: UI Design Specification

## Aesthetic Theme
**"Vintage Field Guide" / "Naturalist's Journal"**
A warm, earthy, and organic aesthetic that allows vibrant bird photography to stand out while maintaining an academic, sophisticated, and tactile character. The layout should feel like a narrow, physical journal page, even on desktop displays.

## Typography
* **Headlines (H1-H6):** Fraunces (Provides an academic, established editorial feel)
* **Body, Metadata, & Micro-copy:** Sora (Clean, modern sans-serif for crisp readability at small sizes)

## Color Palette

### Backgrounds & Surfaces
* **Global Background (Soft Cream):** `#F4F1E8` (RGB: 244, 241, 232) - Applied to the `body` or root wrapper to fill the whole screen.
* **Surface (Weathered Paper):** `#E8E2D0` (RGB: 232, 226, 208) - Used for gallery cards, panels, inputs, and elevated containers.

### Typography & Core UI
* **Primary Text & Headers:** `#2D3A1F` (RGB: 45, 58, 31) - Dark forest green used for headers, primary text, and bold container backgrounds (like image overlays).
* **Secondary Text:** `#6A715E` (RGB: 106, 113, 94) - Muted olive used for subtitles, paragraphs, metadata, dates, icons, and micro-copy.
* **Pure White:** `#FFFFFF` (RGB: 255, 255, 255) - Exclusively used for text inside the dark image overlays and primary buttons to ensure high contrast.

### Accents & Borders
* **Accent (Earthy Gold):** `#B8A678` (RGB: 184, 166, 120) - Used for hover states, focus rings, map pins, and subtle highlights.
* **Borders & Dividers (Pale Sage):** `#CDD2C9` (RGB: 205, 210, 201) - Used for subtle dividers, structural borders, and input outlines.

## Typography Scale, Alignment & Exact Tailwind Classes

**Alignment Rules:** Top Branding and Footer are `text-center`. All Main Content (Headers, paragraphs, lists) are strictly `text-left`.

* **Giant Headers (Logo, Hero Common Name):**
  * `font-fraunces text-5xl md:text-[64px] leading-tight md:leading-[79px] font-normal text-[#2D3A1F]`
* **Section Headers ("Most Recent Capture", "All Captures"):**
  * `font-fraunces text-5xl md:text-[64px] leading-tight md:leading-[79px] font-bold text-[#2D3A1F]`
* **Scientific Names (e.g., *Cyanocitta cristata*):**
  * `font-fraunces text-xs leading-[15px] italic font-bold text-[#6A715E]`
* **Standard Paragraphs & Right-Aligned Data Values:**
  * `font-sora text-xs leading-[15px] font-normal text-[#6A715E]`
* **Left-Aligned Metadata Labels:**
  * `font-sora text-xs leading-[15px] font-bold text-[#6A715E]`
* **Micro-copy / Bylines ("By [Name]", Footer Text):**
  * `font-sora text-[10px] leading-[13px] font-normal text-[#6A715E]`

## Interactive States (Tactile & Skeuomorphic)
Interactions should feel physical, like handling a journal or printed photographs.
* **Cards & Photos (Hover):** Create a subtle lift effect. Use `transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`.
* **Cards & Photos (Active/Click):** Mimic pressing down into the page. Use `active:translate-y-0 active:scale-[0.98] active:shadow-sm`.
* **Links & Social Icons (Hover):** Transition the text/icon color. Use `transition-colors duration-200 hover:text-[#B8A678]`.
* **Focus States (Keyboard Navigation):** Outline active elements. Use `focus:outline-none focus:ring-2 focus:ring-[#B8A678] focus:ring-offset-2 focus:ring-offset-[#F4F1E8]`.

## Accessibility (A11y) Rules
* **Semantic HTML:** Strict adherence to semantic tags (`<main>`, `<article>`, `<section>`, `<time>`, `<footer>`). 
* **SVGs & Icons:** Always apply `fill="currentColor"` (or `stroke="currentColor"`) to SVGs so they inherit the text color of their parent container.
* **Image Alt Text:** All photographs must include descriptive alt text (e.g., `alt="Photograph of a Blue Jay"`).
* **ARIA Labels:** Icon-only anchor links (like social media links) must have descriptive `aria-label` attributes.

## Spacing & Global Layout Architecture

* **Global Wrapper:** To mimic a physical journal page, constrain the main layout to a strict narrow column on all screens. Use `w-full max-w-[440px] mx-auto px-5`.
* **Main Vertical Rhythm:** The root container uses a column layout with `gap-[25px]` between major vertical sections.
* **Internal Component Spacing:** For elements stacked inside a single section, use `flex flex-col gap-3` to keep related info grouped tightly.
* **Top/Bottom Branding Bars:** The top logo area and the bottom footer both use `py-[25px]` (top and bottom padding) and are separated from the main content by a `1px solid #CDD2C9` border.

## Component Specifications

### 1. Hero Section ("Most Recent Capture")
* **Image Container:** Constrain to `aspect-[400/328]`. Must include a border: `border border-[#CDD2C9]`. Image itself uses `object-cover`.
* **Text Layout:** Scientific Name, Bird Name, and Paragraph must be left-aligned.

### 2. Data List Rows (Quick Capture Summary, Profile Metadata)
* **Structure:** Use `flex justify-between items-center py-3` for rows displaying key/value pairs (Dates, Locations, Rarity, Fun Facts, etc.).
* **Typography:** Label is the bold Secondary Text class. Value is the normal Secondary Text class.
* **Dividers:** Separate rows using a solid 1px bottom border (`border-b border-[#CDD2C9]`). 
* **Important:** Ensure the last row does *not* have a bottom border (`last:border-b-0`).

### 3. "All Captures" Feed Cards (Gallery)
* **Stack Spacing:** Space the stacked gallery cards using `gap-[10px]`.
* **Image Container:** Images should fill the container width and use a strict 16:9 ratio (`aspect-video object-cover`). **Do not apply a border to these images.**
* **Bird Name Overlay:** Place a block overlay at the bottom-left using `absolute bottom-0 left-0`. Background is `#2D3A1F` using `px-5 py-2`. Text inside is pure `#FFFFFF` using `font-sora text-xs font-normal`.
* **Card Metadata Footer:** Below the image, house the date and location in a soft Surface background (`#E8E2D0`). Use `flex justify-between items-center px-5 py-4` (or fixed `h-[49px]`).
* **Location Indicator:** Prepend the location text with a subtle map pin SVG icon (ensure the SVG uses `currentColor`). 

### 4. Footer Elements
* **Text Specifics:** Format the attribution exactly as `"Made with ♡ in Charlotte"` utilizing the typographic heart symbol, and center align all text.
* **Social Icons:** Size the SVG icons precisely to `w-[13px] h-[13px]`. 
* **Spacing:** Stack the author name, location text, and social icons in a centered flex column with `gap-[10px]`.

## UI Primitives & Future Components (Search, Filter, Profile)

To support application features not explicitly mocked up in the initial design, adhere strictly to these primitives:

### Inputs & Dropdowns (Search / Filter)
* **Style:** Use `bg-[#E8E2D0]` (Surface) or `bg-transparent` with a 1px solid `border-[#CDD2C9]`.
* **Typography:** Input text should be `font-sora text-xs text-[#2D3A1F]`. Placeholders should be `text-[#6A715E] opacity-70`.
* **Focus States:** Follow the global keyboard focus state rule (`focus:border-[#B8A678]`).

### Buttons
* **Primary (e.g., "Expand More"):** Background `#2D3A1F`, Text `#FFFFFF`, `font-sora text-xs font-bold`. Ensure tactile hover/active states.
* **Secondary/Navigation (e.g., "Back to Gallery"):** Transparent background, `text-[#6A715E]`, `font-sora text-xs font-bold`. Include a `currentColor` left-arrow SVG. Use `hover:text-[#B8A678]` for interactions.

### Map Integration (Mapbox)
* **Aesthetic:** Maps must be styled to match a printed atlas (e.g., monochrome, light sepia, or muted outdoors style) to avoid clashing with the UI. Avoid highly saturated default maps.
* **Markers:** Use the Accent color `#B8A678` or Primary `#2D3A1F` for map coordinate markers.

### Loading & Empty States
* **Loading Skeletons:** Use `animate-pulse bg-[#CDD2C9] rounded-sm` for loading blocks and thumbnails.
* **Empty States (No Data/No Search Results):** Center text in a bordered box. Use `font-fraunces text-lg italic text-[#6A715E]`.
* **Disabled Elements (Missing Audio):** Apply `opacity-50` and `cursor-not-allowed`. Add a standard tooltip on hover.
* **Missing Gallery Artwork:** If `artwork_url` is missing, render a container with `bg-[#E8E2D0] flex items-center justify-center` and place a simple, muted bird SVG icon inside (`text-[#CDD2C9]`).
