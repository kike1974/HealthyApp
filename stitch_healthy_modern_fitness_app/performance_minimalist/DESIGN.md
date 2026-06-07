---
name: Performance Minimalist
colors:
  surface: '#fbf8fc'
  surface-dim: '#dbd9dd'
  surface-bright: '#fbf8fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f6'
  surface-container: '#efedf0'
  surface-container-high: '#e9e7eb'
  surface-container-highest: '#e4e2e5'
  on-surface: '#1b1b1e'
  on-surface-variant: '#44474e'
  inverse-surface: '#303033'
  inverse-on-surface: '#f2f0f3'
  outline: '#75777f'
  outline-variant: '#c5c6cf'
  surface-tint: '#4e5e82'
  primary: '#031636'
  on-primary: '#ffffff'
  primary-container: '#1a2b4c'
  on-primary-container: '#8293ba'
  inverse-primary: '#b6c6f0'
  secondary: '#5c5f60'
  on-secondary: '#ffffff'
  secondary-container: '#e1e3e4'
  on-secondary-container: '#626566'
  tertiary: '#241300'
  on-tertiary: '#ffffff'
  tertiary-container: '#3f2600'
  on-tertiary-container: '#b28c5b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#b6c6f0'
  on-primary-fixed: '#071b3b'
  on-primary-fixed-variant: '#364669'
  secondary-fixed: '#e1e3e4'
  secondary-fixed-dim: '#c5c7c8'
  on-secondary-fixed: '#191c1d'
  on-secondary-fixed-variant: '#454748'
  tertiary-fixed: '#ffddb5'
  tertiary-fixed-dim: '#eabf8a'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#5e4117'
  background: '#fbf8fc'
  on-background: '#1b1b1e'
  surface-variant: '#e4e2e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin: 24px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is anchored in a high-performance, premium aesthetic tailored for the modern fitness enthusiast. It evokes a sense of clarity, discipline, and luxury through a "Performance Minimalist" lens—mixing the structural precision of Corporate Modern design with the airy, spacious qualities of high-end lifestyle editorial.

The target audience seeks a frictionless, professional-grade interface that eliminates distraction, focusing entirely on data-driven progress and motivating imagery. The UI should feel like a premium concierge service: calm, authoritative, and sophisticated.

## Colors
The palette is built on a foundation of "Pure White" (#FFFFFF) to provide maximum breathable space. 

- **Primary:** Deep Navy (#1A2B4C) is used for high-intent actions, primary buttons, and navigational anchors, providing a professional and "high-tech" weight to the interface.
- **Secondary/Surface:** Soft Gray (#F8F9FA) defines the container logic, used for cards and background sections to subtly separate content without harsh lines.
- **Metrics:** Vibrant "Energy Green" and "Protein Orange" are reserved strictly for health data, progress indicators, and success states to ensure biological metrics pop against the neutral base.

## Typography
This design system utilizes **Inter** across all levels to maintain a systematic, utilitarian, and modern feel. 

- **Display & Headlines:** Use tight letter-spacing and bold weights to emphasize progress numbers and section titles. 
- **Body:** Standard weights with generous line height (1.5x) to ensure readability during active movement.
- **Labels:** Use semi-bold weights for data captions and metadata to create clear information hierarchy.

## Layout & Spacing
The layout follows an 8px grid system with a "fixed-fluid" hybrid approach. 

- **Margins:** A standard 24px lateral margin is enforced on mobile and tablet to create a "premium" sense of padding and prevent content from feeling cramped.
- **Grid:** A 12-column grid is used for desktop, while a single-column stack with 16px gutters is preferred for mobile health dashboards.
- **Logic:** Vertical rhythm is driven by the "Stack" variables, with 32px (stack-lg) used to separate major content blocks (e.g., Today's Stats vs. Recommended Workouts).

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Ambient Shadows**. 

- **Level 0 (Background):** Pure #FFFFFF.
- **Level 1 (Cards):** Soft Gray (#F8F9FA) surfaces with a very subtle, highly diffused shadow (0px 4px 20px, 4% opacity black). This creates a "lifted" effect without the heaviness of traditional skeuomorphism.
- **Level 2 (Active States/Modals):** Use increased shadow diffusion and slight backdrop blurs to bring elements to the foreground.

High-quality photography should be placed behind semi-transparent navy overlays when text needs to be superimposed, maintaining the professional "tech" feel.

## Shapes
The shape language is defined by large, welcoming radii that feel modern and safe. 

- **Main Containers:** Content cards must use a 24px (1.5rem / `rounded-xl`) corner radius to match the premium "app-like" feel of modern OS design.
- **Interactive Elements:** Buttons and input fields use a 12px-16px radius. 
- **Secondary Elements:** Small chips or tags use a fully pill-shaped radius to distinguish them from structural cards.

## Components
- **Primary Buttons:** Deep Navy background, white Inter-Medium text, 16px radius, and high-contrast appearance.
- **Metric Cards:** Soft Gray background, 24px radius. Use Energy Green or Protein Orange for progress bars or ring indicators within the card.
- **Input Fields:** Ghost-style borders (1px solid #E9ECEF) that transition to Deep Navy on focus.
- **Lists:** Clean dividers using 1px Soft Gray, with generous 16px vertical padding between items.
- **Progress Rings:** Use a 4px stroke width for energy/activity rings, utilizing the vibrant metric colors against a light gray track.
- **Navigation:** A minimalist bottom bar for mobile with 24px icons and no text labels for a cleaner, high-end look (ensure accessibility through clear iconography).