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

## Shop self-registration (`/register`)

5 step ka form: login details (email OTP), basic information, contact, address, review aur payment.

**Abhi ye sirf preview (demo) hai.** OTP email nahi jata, payment nahi katta, aur data save nahi hota. Asli system jodne ke liye `lib/registration.js` ke teen functions apne server se jodein aur `DEMO = false` karein. Server par zaroori baatein usi file mein likhi hain.

Admin review panel is public website mein nahi hai. Use login wale alag admin system mein banayein.

## SEO, AEO aur GEO

- Title, description aur structured data: `lib/seo.js`
- `sitemap.xml`, `robots.txt`, `llms.txt` apne aap bante hain.
- Domain: default `https://worlddiary.in`. Badalne ke liye `NEXT_PUBLIC_SITE_URL` set karein.
- **Vercel par site default se search engines mein nahi aati** (preview ke liye). Agar Vercel wali site hi asli site banani ho, to `ALLOW_INDEXING=true` set karke dobara deploy karein.
- Apne server par build karne par indexing chalu rehti hai. Staging server par `ALLOW_INDEXING=false` set karein.
- Content badlein to `lib/site.js` mein `updated` tareekh bhi badlein.
