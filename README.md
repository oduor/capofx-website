# Onda – local project

Based directly on the supplied SingleFile snapshot of https://onda-template.modulify.website/ (December 10, 2026), not Radial. Original page markup, styles, captured canvas artwork and embedded typography are retained. All assets required to render the page are local. No npm packages are required.

## Run locally

`npm run dev` (Node.js 18+), then open http://localhost:3000.

## Deploy to Vercel

Import this project directory into Vercel as Other (no framework preset), or run `npx vercel`. Build command `npm run build`, output `dist` (already defined in vercel.json).

## Changes

- Remove the purple hero and decorative section backgrounds entirely, plus the mouse-following overlay. Retain the original 48-second scrolling client-logo marquee and hover pause, original CSS transitions and smooth scrolling. The large footer Onda wordmark is animated with a moving gradient masked to the original captured artwork; its original shader is unavailable, so this animation is a recreation. Reconstruct the scroll-triggered text reveals using IntersectionObserver and the original CSS.
- Keep the navigation horizontal, including on mobile; no dropdown. Remove the Contact section and its calls to action and contact details, carrying forward the earlier instructions. Onda has no Careers or Programs section; its Studio, Services, Work, testimonial and Process remain.
- The original full-color photographs and captured halftone stills are both recovered from the snapshot. The original CSS crossfade on hover is retained. Service and work canvas artwork is still captured as local PNGs because the saved page does not include its original canvas scripts.
- The browser extension overlay and template editing badge are not included. The project contains only the saved homepage, not the original framework source or server endpoints. No deployment has been performed.

Review rights to the original template and its imagery before publishing.
