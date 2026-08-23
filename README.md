# PingOwner Profile Clone

A Next.js + TypeScript recreation of the PingOwner public profile page shown in the supplied screenshots.

## Run

```bash
npm install
npm run dev
```

Then open:

http://localhost:3000/profile

## Notes

- The profile photo is intentionally a CSS placeholder ("ZI"), so no source image is required.
- The page is componentized so themes can be added later without rebuilding the page.
- `Show more` is functional.
- `Share` uses the Web Share API when available and falls back to copying the current URL.
- The external profile cards are placeholders for now; replace their `href` values with the real destinations when desired.
