# Chanakya Associates — React + Tailwind CSS

A responsive, multi-page law firm website frontend built with React, Vite, Tailwind CSS v4 and React Router.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Project structure

- `src/components/` — shared UI components such as navbar, footer and buttons.
- `src/pages/` — website pages.
- `src/data/siteData.js` — editable practice areas, articles and team profiles.
- `src/index.css` — global styles, responsive breakpoints and design system.
- `src/App.jsx` — route configuration.

## Important customisation before publishing

This project uses reasonable placeholder assumptions so you can start development immediately. Please replace:
- Firm address, phone number and email.
- Lawyer names, photographs, qualifications, enrolment details and biographies.
- Actual practice areas and services offered by the firm.
- Office timings and any other business details.
- Placeholder profile images and stock photographs with licensed/approved images.
- Draft privacy policy and disclaimer with firm-approved legal text.

The contact form is currently frontend-only. It validates required fields and displays a demo confirmation, but does not send or store enquiries. Connect it to your Node.js/Express API or an approved form service before launch.

## Images and fonts
Photographs are loaded from Unsplash image URLs and Google Fonts are loaded remotely. Replace these with locally hosted, properly licensed assets if required.

## Legal and professional review
This is a website starter/template, not legal advice. Review all public-facing copy, disclaimers, privacy wording and marketing presentation for compliance with applicable Indian law and professional conduct requirements before publishing.
