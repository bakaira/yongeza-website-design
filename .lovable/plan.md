## Goal

Replace the illustrated fake map in the "Our network" section with your actual Google My Maps of Yongeza station locations.

## What changes

In the Network section of the homepage (`src/routes/index.tsx`):

- Swap the decorative map block (the `.network-map` div with hardcoded pin markers at 24%/49%/65% etc.) for a responsive iframe embedding your My Map, using the embed form of your link:
  `https://www.google.com/maps/d/embed?mid=1VGwTJIC5InoP1CqSRl8xnOpwgxJhMXo`
- Keep the existing rounded card styling (28px radius, border, min-height ~400px, taller on desktop) so it fits the current layout.
- Keep the "50+ active stations" badge as an overlay pill below/over the map, and drop the "Kampala, Uganda" floating label (the map shows this itself).
- Point the existing "Open full interactive map" button at the public view link of the same map (`https://www.google.com/maps/d/viewer?mid=1VGwTJIC5InoP1CqSRl8xnOpwgxJhMXo`) instead of the generic Google Maps search.
- Add `loading="lazy"`, a descriptive `title`, and `allowFullScreen` for accessibility and performance.

The right-hand column (city list, copy) stays as-is.

## One thing to check

Your link is an **edit** link (`/maps/d/u/0/edit`). For the embed to render for visitors, the map's sharing must be set to "Anyone with the link can view" in Google My Maps. If it's still private, the iframe will show a permissions error — I can't verify that from here, so please confirm/flip sharing to public.
