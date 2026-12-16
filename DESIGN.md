---
name: Açaí Império
description: Home editorial de marca com narrativa de pote controlada por scroll.
colors:
  wine: "#140617"
  plum: "#280B2B"
  pulp: "#340C38"
  label: "#47102E"
  shield: "#4A1A7E"
  forest: "#152E22"
  lime: "#B8D935"
  gold: "#F2C94C"
  cream: "#F4EFE6"
  ink: "#230B28"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(48px, 6vw, 88px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.18em"
rounded:
  pill: "999px"
  status: "16px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 23px"
    height: "52px"
  button-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 23px"
    height: "52px"
---

# Design System: Açaí Império

## Overview

**Creative North Star: “A Amazônia em movimento.”**

The page opens like a botanical, sensory editorial scene: a dark wine ground, a sculptural pot and lid, and pulp-colored curtains. A reversible scroll story carries the visitor from the front label through the opening and pour into a light section about the brand.

Fraunces gives the main statements a human, tactile voice. Plus Jakarta Sans keeps the controls and explanatory copy direct. The approved direction avoids sports styling, blue, orange, turquoise, and condensed all-caps display type.

**Key Characteristics:**

- Deep wine and pulp violet are the main surfaces.
- Gold and lime are reserved for high-contrast actions and small accents.
- The pot and lid are authored SVG forms, marked as a provisional 2.5D mockup.
- Scroll positions map to deterministic reversible states.

## Colors

The full palette moves from wine-dark product scenes to a cream closing section.

### Primary

- **Vinho escuro** (#140617): deepest hero and body ground.
- **Ameixa** (#280B2B): radial backdrop depth.
- **Polpa** (#340C38): curtains and the essence section's drip edge.
- **Rótulo** (#47102E): brand label field behind the supplied mark.
- **Escudo roxo** (#4A1A7E): illustrated label accent.

### Secondary

- **Verde mata** (#152E22): optional deep accent surface.
- **Lima** (#B8D935): brief labels and small quality markers on dark surfaces.
- **Ouro** (#F2C94C): primary actions and small movement cues.

### Neutral

- **Creme** (#F4EFE6): text on dark scenes and the Nossa Essência ground.
- **Tinta** (#230B28): text on gold and cream.

## Typography

**Display / Body / Label Fonts:** Fraunces / Plus Jakarta Sans. Fraunces carries the short editorial statements; Plus Jakarta Sans keeps details legible at small sizes. Both are self-hosted as WOFF2.

### Hierarchy

- **Display** (500, responsive 48–88px, 0.98 line-height, -0.045em): hero statement.
- **Headline** (500, responsive 40–70px, 1.02 line-height): sequential story panels and section heading.
- **Body** (400, 16px desktop, 13–15px mobile, 1.65–1.8 line-height): explanatory copy.
- **Label** (700, 9–10px, 1.5 line-height, 0.14–0.18em tracking): eyebrow and status badge.

## Layout

Desktop uses a full-height sticky scene across 580svh, with editorial copy to the left and the pot to the right. Mobile uses 460svh, centers the pot beneath compact copy, and simplifies shadows and decorative layers. At 760px the layout becomes vertical; 390px is the compact width adjustment. The next section is light and follows the pulp-curtain transition. Safe-area insets are observed.

## Elevation & Depth

Depth comes from layered SVG shading, a soft product shadow, and offset shadows on the label and lid. The backdrop glow is environmental and stays subtle; simplified mode removes blur-heavy treatment.

**Shadow Vocabulary:** `0 8px 25px rgb(242 201 76 / 15%)` on the gold action; `0 28px 30px rgb(5 0 7 / 38%)` on the pot illustration; `0 10px 35px rgb(5 0 7 / 40%)` on order feedback.

## Shapes

Actions and chips use pill corners (999px). The label follows an organic shield-like cup panel; the SVG silhouettes and curtains use curved edges. Status feedback uses a 16px corner radius.

## Components

- **Primary action:** gold fill, ink text, pill shape, 52px height, clear arrow cue. It opens the configured order URL; when none exists it announces that the channel still needs confirmation.
- **Light action:** cream fill and ink text for the closing product-story CTA.
- **Navigation:** compact wordmark link and a 44px-minimum delivery action in the top row.
- **Quality chips:** outlined, pill-shaped labels with a lime dot. Their claims need brand validation before publication.
- **Prototype badge:** low-emphasis outline that identifies the mockup and pending copy validation.
- **Signature scene:** separate SVG cup body and hinged lid, a pouring path, a bowl, and a pulp curtain. Each state is resolved from normalized scroll progress.

## Do's and Don'ts

### Do:

- **Do** keep the approved palette and the two self-hosted type families.
- **Do** map scroll state to the same transforms in either scroll direction.
- **Do** keep the provisional mockup and pending-copy marker visible in review builds.
- **Do** check the compact 320px layout and reduced-motion flow.

### Don't:

- **Don't** present origin, purity, texture, or fulfillment copy as verified until the brand confirms it.
- **Don't** add product schema or customer/service facts without evidence.
- **Don't** add a catalog or footer to this surface.
- **Don't** add WebGL, a scroll hijacking library, sports motifs, blue, orange, or turquoise.
