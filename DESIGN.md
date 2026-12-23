---
name: HAKU HOSTEL
description: Hospitalidad editorial cálida para descubrir HAKU en Miraflores y continuar a una reserva externa.
colors:
  primary: "#0045ff"
  warm: "#f7f4ee"
  ink: "#17191f"
  terracotta: "#c47c61"
  sand: "#e7e1d7"
  white: "#fffdfa"
  muted: "#62636a"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(44px, 13vw, 54px)"
    fontWeight: 500
    lineHeight: 0.99
    letterSpacing: "-0.055em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "10px"
    fontWeight: 800
    letterSpacing: "0.16em"
rounded:
  small: "10px"
  medium: "18px"
  large: "28px"
spacing:
  section-mobile: "64px"
  section-desktop: "82px"
  shell-mobile-gutter: "16px per side"
  shell-tablet-plus-gutter: "28px per side"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.small}"
    padding: "0 20px"
    height: "52px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.terracotta}"
    rounded: "{rounded.small}"
    padding: "0 20px"
    height: "52px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.small}"
    padding: "0 20px"
    height: "52px"
---

# Design System: HAKU HOSTEL

## Overview

**Creative North Star: “Hospitalidad editorial cálida”**

HAKU's interface pairs the familiarity of a welcoming hostel with the considered pacing of an editorial travel journal. Warm off-white surfaces, compact uppercase section markers, expressive Manrope headlines and real photographs create a recognisable story of the hostel before asking the visitor to reserve.

The visual language balances shared experiences with space to rest. Blue carries the brand and the main reservation action; terracotta is a quieter signal in details and secondary actions. Photographs do the work of showing the real place. Clear bilingual copy and practical stay information support trust and make the path to the external reservation system predictable.

**Key Characteristics:**

- Warm, light canvas with a small, deliberate palette.
- Editorial headings paired with readable, practical body copy.
- Asymmetric photographic crops and section-specific compositions.
- Real hostel imagery and concise, useful content.
- A visible blue reservation path, with Spanish and English treated as equal experiences.

## Colors

The palette uses warm paper and soft sand as the quiet base, near-black for readable text, HAKU blue for identity and primary actions, and terracotta for restrained accents. These values are the current CSS custom properties in `src/app/globals.css`.

### Primary

- **HAKU Blue** (#0045ff): Logo identity, primary booking buttons, links, selected icons and highlighted heading words.
- **Terracotta** (#c47c61): Kicker rules, small labels and secondary outlined actions. Keep it subordinate to blue.

### Neutral

- **Warm Paper** (#f7f4ee): Main page and modal background.
- **Soft Ink** (#17191f): Main text and dark footer/experience surface.
- **Sand** (#e7e1d7): Image placeholders and gentle supporting surfaces.
- **Warm White** (#fffdfa): Raised or contrasting light surfaces, including the booking footer.
- **Muted Text** (#62636a): Secondary descriptions and supporting information.
- **Fine Rule** (rgba(23, 25, 31, 0.14)): Subtle borders and dividers.

Several section surfaces are direct CSS values rather than shared color tokens: `#efe9df` for the trust strip, `#f0ebe3` for services, `#fbf9f5` for stay information, and `#24262d` for the dark photo placeholder. Preserve these as existing local treatments unless a deliberate token migration is approved; do not silently substitute them.

**The Blue-For-Action Rule.** Reserve the strongest blue emphasis for the brand, meaningful links, and booking actions. Keep decorative terracotta accents small.

## Typography

**Display / Body / Label Fonts:** Manrope for display and section headings; DM Sans for body text, navigation, labels and controls. Both are bundled locally through `@fontsource` in the locale layout. Manrope gives headlines a distinctive editorial voice; DM Sans keeps practical details approachable and easy to scan.

### Hierarchy

- **Display / hero headline** (Manrope 500, `clamp(44px, 13vw, 54px)` on the mobile base and `clamp(58px, 5.3vw, 78px)` from 900px, 0.99 line-height, -0.055em tracking): Main welcome and reservation invitation. A highlighted word uses blue, not a separate font treatment.
- **Section headline** (Manrope 500, `clamp(38px, 10vw, 52px)` base; selected room and stay headings have desktop-specific clamps): Section title, commonly broken into two editorial lines.
- **Room title** (Manrope 600, `clamp(22px, 6.5vw, 29px)`, 1.15 line-height): Distinguishes shared and private accommodation.
- **Body** (DM Sans 400, usually 16px and 1.6 line-height for introductory copy; supporting component copy commonly 12–14px): Descriptions, location and practical information.
- **Control** (DM Sans 750, 13px, 0.02em tracking, 52px minimum height for `.button`): Primary and secondary actions.
- **Kicker / eyebrow** (DM Sans 800, 10px, 0.16em tracking, uppercase): Small section identifiers led by a fine terracotta rule.

The CSS uses `clamp()` and local rules for many headings, so there is no single global type scale. Those role descriptions record recurring usage, not a new token system. Check translated copy at narrow widths: Spanish and English can wrap differently.

## Layout

The page is a single bilingual editorial journey: hero, highlights, experience, rooms, services, gallery, location, stay details, final reservation call-to-action and footer. The independent rooms routes remain part of the product. The page alternates compositions and surfaces rather than repeating one card grid throughout.

- **Container:** `.shell` is capped at 1440px. It uses 16px side gutters below 700px and 28px from 700px upward.
- **Section rhythm:** Standard sections use 64px vertical padding at the base and 82px from 900px. Services use their own 58px base and 72px desktop spacing. Hero and CTA have separate, tighter spacing.
- **Responsive thresholds:** The stylesheet includes 360px (hero action stacking), 700px (tablet-style grids), 900px (desktop section and hero layouts), 1120px (desktop navigation and room composition), and 1500px (large display refinements). A separate 900px landscape rule adjusts the experience photography. These are implementation thresholds, not device labels.
- **Hero:** A stacked copy-and-photo layout on narrow screens becomes a two-column editorial layout from 900px. The entrance photo has asymmetric rounded corners; its crop is `cover` with a tuned object position.
- **Experience:** Copy and two real photos stack on narrow screens. At wider landscape sizes, the copy aligns beside a wider lead photo and narrower companion image.
- **Rooms:** Introductory copy sits above photographs on small screens. Tablet and desktop arrange two image-led accommodation features side by side.
- **Services:** Compact rows follow the section introduction. The wider layout uses an intro column and a two-column list; on desktop the intro can remain sticky under the header.
- **Gallery:** Four featured photos use an asymmetric editorial arrangement on desktop. The mobile base uses two columns, with the first and fourth images spanning the row. The lightbox exposes the complete configured set of eight photographs.
- **Location and stay details:** Location is copy beside an interactive embedded map at desktop and stacked on mobile. Stay details use two balanced columns above tablet width and a natural vertical stack below it.
- **Dialogs:** Booking and services dialogs become bottom sheets on small screens, with independently scrollable content regions and fixed header/footer areas. At 700px, the booking dialog is centered; the services dialog centers with a maximum panel width of 760px.

## Elevation & Depth

Depth is restrained and functional. The ordinary page relies mainly on surface changes, borders and photo framing. Shadows identify interactive layers rather than decorate every section.

**Shadow Vocabulary**

- Blue booking action: `0 10px 24px rgba(0, 69, 255, .17)`; hover becomes `0 14px 30px rgba(0, 69, 255, .25)`.
- Booking and services bottom sheets: `0 -18px 50px rgba(23, 25, 31, .22)`.
- Centered desktop dialogs: `0 25px 80px rgba(23, 25, 31, .28)`.

The sticky header uses a near-opaque warm background and a fine lower rule. At desktop scroll state, it becomes slightly more translucent with an 8px backdrop blur. Keep the map, dark photo placeholder and dialog backdrop distinct from ordinary page surfaces.

## Shapes

Shape language combines soft, familiar rounded rectangles with a few asymmetrical photographic corners. Common radii are 10px for controls, 18px for image and medium components, and 28px for large surfaces. Some signature elements have local values: the hero uses 80/18/54/18px corners on mobile and 120/18/80/18px on desktop; dialogs use a 26px top radius as bottom sheets and 24px when centered. The CTA panel uses 26px.

Thin rules (`rgba(23, 25, 31, 0.14)`) divide information without boxing every item. Images stay clipped inside their fixed rounded containers. Avoid adding a decorative pill or card treatment where a simple line or open layout already exists.

## Components

**Header and navigation — compact, persistent orientation.** The header is sticky and 72px high at the base, changing to 84px from 900px. The logo anchors the left; a blue booking action and language switch remain available. Desktop navigation appears from 1120px. The mobile menu opens below the header, uses large 22–31px Manrope links, locks background scrolling, and closes with Escape. Focus returns to the menu toggle. Desktop link underlines animate in blue. Preserve the visible focus ring and the skip-to-content link.

**Buttons and text links — clear next steps.** The main button is blue with white text; secondary hero action is transparent with terracotta border/text; location uses a blue outline; CTA uses a white button on blue. Buttons have 52px minimum height, 10px radius and compact bold labels. Text links use a 44px minimum target and a simple underline. Hover/active motion is limited to suitable pointer devices for image and arrow effects; actions remain understandable without hover. Focus-visible uses a 3px blue outline with 3px offset, changed to white on selected dark surfaces.

**Room features — photography first, details second.** Each home feature has a fixed, clipped image region, a Manrope title, short DM Sans description and a booking link that leads into the site's existing reservation flow. The rooms page uses larger bordered white panels with image galleries. Use only actual configured HAKU room photographs; do not digitally change room attributes.

**Services — practical facts in compact rows.** A section introduction and six current highlight rows lead to a details dialog. Each row pairs a blue line icon with a concise label and supporting note. The dialog uses a warm surface, a clear heading, scrollable categorized details and a contact link. Do not imply services that are not confirmed in `src/config/hostelInfo.ts`.

**Gallery and lightbox — real spaces, full-size viewing.** The gallery's photo buttons include descriptive accessible names and open a native `<dialog>`. The lightbox contains the full set, previous/next controls, a counter, Escape handling and touch swipe. Its photo uses `object-fit: contain` on a dark stage so portrait images are not forced into landscape crops. Keep the surrounding tile fixed while the image receives a subtle zoom on hover-capable fine pointers.

**Stay information and rules — scannable before booking.** Schedule, rates/payment and hostel policies come from shared bilingual information in `src/config/hostelInfo.ts`. Schedule and rates are visible; each policy uses native `<details>` and `<summary>` with a plus icon. Several policies can remain open simultaneously. The booking modal reuses the same components and source. Modern browsers animate details content when `interpolate-size` is supported; native open/close remains functional without it.

**Booking flow — conditions before the external engine.** A native modal dialog first presents stay conditions. The second step lazily loads the configured BananaDesk booking iframe. On mobile it is a bottom sheet with a scrollable middle and persistent header/footer; from tablet width it is centered. Closing restores the prior scroll position and focus. Do not describe the external provider as an in-house booking engine or bypass the configured flow.

**Location — direct and useful.** The location pairs the verified address and an external Google Maps directions link with a lazy-loaded MapLibre GL JS map. It uses the OpenFreeMap Bright vector style (`https://tiles.openfreemap.org/styles/bright`), based on OpenMapTiles and OpenStreetMap data. The map is initialized by an `IntersectionObserver` with a 300px root margin; MapLibre is dynamically imported rather than included in the initial page bundle. Its public worker is copied from the installed dependency into `public/vendor/maplibre/` during build and registered with `setWorkerUrl()` before map creation. Keep this build step and the CSP allowances for the worker and OpenFreeMap tile requests together.

The initial camera is tuned by container width: below 480px it uses zoom 14.8; below 850px it uses zoom 15; wider layouts use zoom 15.25. The HAKU pin uses the verified Google Maps coordinates, the real entrance photo, HAKU blue and a compact label; activating it opens a small address popup. On coarse pointers, map drag is disabled to protect page scrolling, while cooperative gestures and native zoom controls remain available. When WebGL or style loading fails, a warm-surface fallback presents the hostel address and Google Maps directions link.

The cartographic styling keeps a neutral light ground, natural blue water, green parks and muted buildings. Current source values are `#f6f8f5` background, `#a8d2e4` water, `#d1e5ca` parks/grass, `#c4dcbc` woodland, `#eef0ed` buildings, `#f2f4f1` residential land, `#ffffff` principal streets and `#26343a` labels. Prefer the source feature's local `name` before English/transliteration fallbacks. All source attributions supplied by the style must remain visible through MapLibre's attribution control.

Cartographic labels are sourced from a separate, independently updated map database; they do not automatically stay in sync with Google Maps. Only make narrow, verified label corrections while preserving useful POIs. The current style maps the old OpenStreetMap label “Backpacker's Family Club” at Calle Berlín 1089 to the currently listed “Great Partners hostel”; this keeps the location visible without presenting the obsolete name. It filters the source's nearby HAKU hostel POI so it does not duplicate the custom HAKU marker. Do not remove other nearby hostels or businesses based on competition or uncertain closure status.

**Final CTA and footer — confident close.** The final CTA places a short invitation and reservation action on a blue rounded panel, with Instagram as a secondary route. The footer changes to the soft-ink surface and retains the logo, bilingual navigation, Instagram, reservation link and return-to-top control.

**Motion — purposeful and progressive.** CSS variables define feedback (120ms), microinteractions (180ms), components (220ms), secondary appearances (360ms) and editorial reveals (680ms), with `cubic-bezier(.22, 1, .36, 1)` as the shared ease and `cubic-bezier(.4, 0, 1, 1)` for exits. Special photo transitions include 600ms hover zoom and 720ms image reveal. The hero uses short title/photo/copy/action entrances; experience and CTA use one-time observer-based reveals; services can reveal rows. Touch layouts shorten reveal durations and remove stagger. Room and gallery content has no scroll-entry reveal. Parallax is limited to the lead experience photo on wide, fine-pointer screens. `prefers-reduced-motion` removes meaningful animation and smooth scrolling. Content is designed to remain visible without JavaScript-driven reveals.

**Accessibility — verified implementation patterns and open checks.** The code includes semantic landmarks/headings, language-specific documents, skip navigation, descriptive image alternatives, native links/buttons/details/dialogs, keyboard Escape and arrow-key paths, visible focus styles, and modal focus/scroll management. Common controls use 44px minimum targets, with the main button at 52px and policy summaries at 72px on the page. A full contrast-ratio audit across every text/surface combination has not been recorded here. The live MapLibre controls, attribution visibility and browser-specific dialog behavior still need continued manual verification.

## Do's and Don'ts

### Do:

- **Do** use the current HAKU blue `#0045ff` for the primary reservation path and meaningful links.
- **Do** pair Manrope display headings with DM Sans body and control copy.
- **Do** keep the warm paper background `#f7f4ee`, soft-ink text `#17191f`, and terracotta accents restrained.
- **Do** use real configured hostel photography and preserve each image's intended crop and responsive `sizes`.
- **Do** keep Spanish and English routes, labels, navigation and booking access equivalent in meaning.
- **Do** preserve visible focus, semantic controls, keyboard operation and the reduced-motion behavior.
- **Do** prefer an open editorial composition and fine divider when a bordered card is not needed for hierarchy.
- **Do** keep practical hostel facts centralized and verified before changing public copy.

### Don't:

- **Don't** introduce stock or generated imagery, fabricated services, prices, reviews, awards or policies.
- **Don't** turn the hostel into an all-party or luxury-hotel identity; the existing visual balance accommodates social connection and rest.
- **Don't** add a new accent palette, gradients, dense icon decoration or repetitive cards without a clear content need.
- **Don't** make hover the only way to discover or activate an action.
- **Don't** hide essential content until an observer or animation runs.
- **Don't** replace the external reservation integration or imply that the website confirms a booking.
- **Don't** claim a complete contrast audit from the presence of focus styles alone.
