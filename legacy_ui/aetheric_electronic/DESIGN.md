---
name: Aetheric Electronic
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#434655'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#855300'
  on-secondary: '#ffffff'
  secondary-container: '#fea619'
  on-secondary-container: '#684000'
  tertiary: '#006242'
  on-tertiary: '#ffffff'
  tertiary-container: '#007d55'
  on-tertiary-container: '#bdffdb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  section-padding-desktop: 80px
  section-padding-mobile: 40px
---

## Brand & Style
The brand personality is high-end, precise, and visionary. It targets discerning tech enthusiasts who value craftsmanship and performance over pure utility. The UI must evoke a sense of calm authority through expansive whitespace, meticulous alignment, and a "physical-digital" hybrid aesthetic.

The design style is **Futuristic Minimalism** with a **Glassmorphic** layer. It blends the structural discipline of Apple’s interface guidelines with the atmospheric depth of modern SaaS platforms. Key characteristics include:
- **Optical Precision:** Elements feel weighed and measured, utilizing generous internal padding.
- **Atmospheric Depth:** Usage of frosted glass and background blurs to suggest layers of information.
- **Subtle Motion:** Hover states should feel like a physical lift or a soft glow rather than a harsh color change.

## Colors
The palette is rooted in professional neutrals to allow product photography to remain the focal point.
- **Primary (Electric Indigo):** Used sparingly for interactive cues, progress indicators, and active states.
- **Amazon Premium (Gilded Ember):** A sophisticated gold-orange (#F59E0B) specifically reserved for high-conversion actions. It is treated with a slight gradient to avoid a "flat" or "cheap" look.
- **Neutrals:** Light mode uses a base of "Off-White" (#F8FAFC) to reduce eye strain, while Dark Mode utilizes "Deep Charcoal" (#0B0E14) to maintain depth without the harshness of pure black.
- **Surface Treatments:** Both modes utilize semi-transparent surfaces with a 20px-40px backdrop blur to create a premium, layered glass effect.

## Typography
The system uses **Inter** for its neutral, systematic character. The hierarchy is driven by significant variations in weight and letter spacing rather than just size.
- **Display Text:** Tight kerning and heavy weights create a modern, impactful "tech" feel.
- **Body Text:** Generous line heights (1.6) ensure readability during long-form reviews.
- **Labels:** Small, uppercase labels with increased letter spacing (0.1em) are used for categories and metadata to create an editorial feel.
- **Mobile Scaling:** Large headers downscale aggressively to prevent awkward line breaks on narrow viewports.

## Layout & Spacing
The layout follows a **Fluid Grid** system within a 1280px container. 
- **The 8px Rule:** All margins and paddings are multiples of 8px to maintain mathematical harmony.
- **Whitespace as a Feature:** Increase section padding to 80px+ on desktop to allow the "premium" nature of the products to breathe.
- **Reflow:** On mobile, margins reduce from 40px to 20px, and grid columns collapse from 12 to 4 or 2 depending on the component density.

## Elevation & Depth
Depth is communicated through **Tonal Glassmorphism** rather than traditional heavy shadows.
- **Level 1 (Base):** The main background.
- **Level 2 (Cards):** Light mode uses a 1px white border (0.1 opacity) and a soft, wide-spread shadow (Y: 10, Blur: 30, Opacity: 0.04). Dark mode uses a subtle inner glow.
- **Level 3 (Popovers/Nav):** High backdrop-blur (30px) with a semi-transparent fill.
- **Transitions:** Elements should "lift" on hover by decreasing blur radius and slightly increasing the Y-offset of shadows.

## Shapes
The shape language is "Squircle-adjacent." 
- **Standard Radius:** 16px for cards and major containers to evoke a friendly yet modern feel.
- **Button Radius:** 12px for standard actions; 100px (Pill) for specific "Amazon" calls to action to differentiate the primary conversion path.
- **Inputs:** 12px radius to match buttons, maintaining a consistent interactive language.

## Components
- **Cards:** Product cards must have a clean white or dark-gray background with a 1px subtle stroke. Images should have a 5% zoom effect on hover.
- **The Amazon Button:** Should use a subtle linear gradient (Top: #FBBF24 to Bottom: #F59E0B). On hover, it should gain a soft outer glow in the same color.
- **Standard Buttons:** Ghost or outline styles with a primary blue border. Solid primary blue is reserved for secondary navigation links.
- **Inputs:** Glassmorphic fill (rgba 255, 255, 255, 0.05) with a 1px inset shadow to create a "pressed into the glass" effect.
- **Navbar:** 72px height, sticky, with a `backdrop-filter: blur(20px)`. Use a bottom border of 1px with 5% opacity to define the edge without a hard line.
- **Spec Chips:** Small, rounded-md chips for technical specs (e.g., "4K", "OLED") using a light-gray fill and semi-bold typography.