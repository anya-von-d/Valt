# MedVaultUSA Design Guidelines

## Design Approach: Minimalist Monochrome

**Selected Approach:** Reference-based with Apple HIG minimalism + Stripe's restraint
**Core Principle:** Black and white minimalism emphasizing trust, security, and medical professionalism through negative space and typographic hierarchy.

---

## Typography

**Font System:**
- Primary: Inter or DM Sans (via Google Fonts)
- Headings: 600-700 weight, crisp letter-spacing (-0.02em for large text)
- Body: 400 weight, generous line-height (1.7)
- Accent: 500 weight for labels/CTAs

**Hierarchy:**
- Hero Headline: 3.5rem - 4.5rem desktop, 2.25rem mobile
- Section Headlines: 2.5rem - 3rem desktop, 1.875rem mobile
- Subheadings: 1.25rem - 1.5rem
- Body: 1rem - 1.125rem
- Labels/Small: 0.875rem

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32
**Section Padding:** py-20 to py-32 desktop, py-12 to py-16 mobile
**Container Max-Width:** max-w-6xl for content sections, max-w-7xl for full-width sections

---

## Page Structure & Key Sections

### 1. Navigation
- Fixed top navigation, minimal black bar (h-16)
- Logo left, nav links center, CTA button right
- Border-bottom: 1px in light gray (#e5e5e5)

### 2. Hero Section
- 80vh height, centered content
- Large headline emphasizing "Your Medical Records. Anywhere. Anytime."
- Supporting subheadline about instant access during travel/emergencies
- Single prominent CTA button
- Hero image: Clean medical-themed abstract image (blurred medical professional with tablet, or abstract geometric pattern suggesting security/organization)
- Button over image: backdrop-blur treatment with subtle border

### 3. Problem/Solution Section
- Two-column layout (lg:grid-cols-2)
- Left: "The Problem" - text highlighting inaccessible records risk
- Right: "The Solution" - MedVaultUSA value proposition
- Generous whitespace between columns (gap-16)

### 4. Features Section
- Three-column grid (md:grid-cols-3)
- Each feature: icon (simple line art in black), headline, description
- Features: Instant Access, Secure Storage, Universal Sharing
- Minimal card treatment (no borders, just spacing)

### 5. How It Works
- Numbered steps (1-3), horizontal flow desktop
- Simple iconography representing: Store → Access → Share
- Clean typography hierarchy, numbered circles in black

### 6. About Section
- Single column, centered content (max-w-3xl)
- Founder story: Charlotte Wardell background
- Professional headshot (optional grayscale treatment)
- Quote format for key insight about incomplete medical information
- Section feels editorial, magazine-like

### 7. Final CTA
- Centered, spacious section (py-32)
- Headline + supporting text + CTA button
- Clean, simple, impactful

### 8. Footer
- Minimal design: single row with links (About, Privacy, Terms, Contact)
- Copyright center-aligned below
- Subtle top border

---

## Component Library

**Buttons:**
- Primary: Black background, white text, rounded corners (rounded-lg)
- Hover: Slight opacity shift (hover:opacity-90)
- Padding: px-8 py-3 for primary CTAs

**Cards (Features):**
- No visible borders
- Subtle hover: slight scale transform (hover:scale-105)
- Icon at top, title below, description follows

**Icons:**
- Use Heroicons (outline style for minimalism)
- Consistent sizing: w-12 h-12 for feature icons

---

## Images

**Hero Image:** Clean, professional medical environment or abstract security pattern. Suggested: Minimalist composition of hands holding mobile device with blurred medical setting, or geometric pattern suggesting data organization. Black and white or desaturated.

**Founder Photo:** Professional headshot of Charlotte Wardell, grayscale treatment for consistency.

**Optional Accent Images:** Abstract line illustrations representing security, accessibility, or medical care - all in black line art style.

---

## Visual Treatment

- Pure black (#000000) and white (#FFFFFF) as primary
- Single gray for borders/dividers (#e5e5e5)
- No gradients, shadows minimal and subtle (if any)
- Generous negative space throughout
- All imagery converted to grayscale or B&W for consistency