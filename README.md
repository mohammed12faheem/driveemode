# DriveeMode Website

A white and Electric Amber company website for electric vehicle leasing in Hyderabad and Bangalore.

## Run on your computer

1. Install Node.js 22 or newer and Bun (https://bun.sh).
2. Extract this ZIP and open a terminal inside the extracted folder.
3. Install packages: `bun install`.
4. Start the website: `bun run dev`.
5. Open the local address printed in the terminal.

To create a production version, run `bun run build`. For local preview, run `bun run preview`.

## Included

React, TypeScript, Tailwind CSS, Vite and TanStack Start; all website source files, configuration, tests, lockfile, logo and photos.

## Change the website

- Page sections: `src/components/site/`.
- Fleet counts and lease rates: `src/components/site/data.ts`.
- Colors: `src/styles.css`.
- Contact details: `CONTACT` in `src/components/site/Closing.tsx`.

The contact form stays disabled until a real contact email is supplied. When enabled, it opens the visitor’s email app; it does not send email directly. Fleet numbers are historical. Income estimates are examples, not actual revenue or profit. App and dashboard screens are illustrative.

The downloadable copy includes images in `public/media/` so it does not depend on the preview’s image service. No private credentials, installed packages or generated output are included.
