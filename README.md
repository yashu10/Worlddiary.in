# World Diary – Website

World Diary ki landing website. Next.js (App Router) aur Motion se bani hai.

## Chalane ke liye

Node.js 20.9 ya usse naya version chahiye.

```bash
npm install
npm run dev
```

Phir `http://localhost:3000` kholein. Agar aapke device par "reduce motion" on hai, to saare animations dekhne ke liye `?motion=full` lagayein.

## Production

```bash
npm ci
npm run build
npm start
```

`npm start` port 3000 par chalta hai. Doosre port ke liye: `npm start -- --port 4000`

## Content badalne ke liye

| Kya | Kahan |
|---|---|
| Price, contact, store links, FAQ, agent levels | `lib/site.js` |
| Section ka text | `components/` |
| Design | `app/globals.css` |
| App screenshots aur logo | `public/` |
| Agent brochure PDF | `public/downloads/` |

## Live karne se pehle

- `lib/site.js` mein App Store aur Shop login ke link abhi `#` hain.
- Footer ke social, Terms, Privacy aur Refund links abhi khali hain.
- FAQ ke sawaal 2 se 5 ke jawab aur agent ki jaankari draft hai, confirm karein.
- App screens mein sample data hai.
