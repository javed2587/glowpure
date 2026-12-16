# Glow Pure Website: Setup, Google Form, Vercel and Hostinger Domain Guide

## 0. Run it locally
```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build -> dist/glow-pure/browser
```

## Project structure (what to change, and where)
| Task | File |
|---|---|
| Logo (unchanged) | Put the client's logo at `public/images/logo.png`, nothing else needed |
| Brand colours | `:root` variables at the top of `src/styles.scss` (match them to the logo) |
| Phone, WhatsApp, delivery charges, currency | `src/app/config/site.config.ts` |
| Products (name, price, images, video) | `src/app/data/products.ts` |
| Reviews | `src/app/data/reviews.ts` |
| Video section | `src/app/data/videos.ts` |
| Google Form | `src/app/config/google-form.config.ts` |

Every page and section has its own component in `src/app/components/`:
`header, footer, hero, features, product-list, product-card, product-detail, video-gallery (+ video-player), reviews, cart, checkout, order-success, home`.
Services: `cart.service.ts` (signals + localStorage), `product.service.ts`, `order.service.ts` (sends the order to Google Form).

## 1. Receiving orders through Google Form (no payment gateway)
The customer fills the checkout form inside the website, and the website sends that data to your Google Form in the background. The customer never sees a Google page, and the full order summary (products, quantities, total) is sent automatically.

1. Go to https://forms.google.com and create a new form with these 8 questions (Short answer or Paragraph), in this order:
   Full Name, Phone, Email, City, Address, Order Details, Total Amount, Notes
   (Do not mark any question as "Required"; the website does the validation.)
2. Click the ⋮ menu > **Get pre-filled link** > type anything in each field (e.g. name, phone...) > **Get link** > Copy.
3. The link will look like:
   `https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform?usp=pp_url&entry.123456=name&entry.789012=phone...`
   - The part between `/d/e/` and `/viewform` is the **formId**
   - Copy each `entry.XXXX` number next to its matching field in `google-form.config.ts`.
4. Form > **Responses** > click the green Sheets icon: all orders will collect in a Google Sheet.
5. Responses > ⋮ > turn on **Get email notifications for new responses** to get an email for every order.
6. Place a test order and check that the entry appears under Responses.

> Note: because of CORS, Google Form does not return a visible "success" response (`mode: 'no-cors'`), but the entry is still saved. So always do one test order.

## 2. Images and videos
- Images: put them in `public/images/products/` (JPG/WebP, about 1000×1000, under 200KB), then in `products.ts`: `images: ['images/products/serum-1.jpg', 'images/products/serum-2.jpg']`. The first image is the main one; the rest show in the gallery.
- Videos, two ways:
  - **MP4 file:** put it at `public/videos/serum.mp4`, then `video: { type: 'mp4', src: 'videos/serum.mp4', poster: 'images/products/serum.jpg' }`. Keep videos under 10MB (compress with HandBrake).
  - **YouTube (better and faster):** `video: { type: 'youtube', src: 'VIDEO_ID' }` (the part after `watch?v=`).
- The sample video currently used (the flower) is only a demo; replace it with real videos.

## 3. Deploy on Vercel
1. Push the code to GitHub (a private repo is fine).
2. Go to https://vercel.com > log in with GitHub > **Add New… > Project** > **Import** the repo.
3. Framework: **Angular** (detected automatically). `vercel.json` is already included; it sets the build command, the output folder (`dist/glow-pure/browser`) and a rewrite so refreshing a page never gives a 404. Click **Deploy**.
4. From then on, every `git push` updates the website automatically.

(Without GitHub: `npm i -g vercel`, then run `vercel --prod` in the project folder.)

## 4. Connecting the Hostinger domain to Vercel (hosting on Vercel, domain stays at Hostinger)
1. Vercel > your project > **Settings > Domains** > add `glowpure.com` (the client's real domain) and also `www.glowpure.com`. If Vercel asks, redirect www to the main domain.
2. Vercel will now show the DNS records, usually:
   - `A` record, Name `@`, Value `76.76.21.21` (or whatever IP Vercel shows)
   - `CNAME` record, Name `www`, Value `cname.vercel-dns.com` (or whatever value Vercel shows)
   **Always use exactly the values Vercel shows on screen.**
3. Hostinger hPanel > **Domains** > select the domain > **DNS / Nameservers** > **DNS records**:
   - First **delete** the existing **A** record for `@` and the **CNAME** for `www` (Hostinger's parking/website records).
   - **Add** the two new records above (TTL default or 3600).
   - Keep Hostinger's nameservers; no need to change them.
   - If the domain uses Hostinger email, do not touch the **MX** records.
4. Within 10 minutes to 24 hours, Vercel will show "Valid Configuration" and SSL (https) is added automatically.
5. To check: enter your domain at https://dnschecker.org and look at the A record.

## 5. Suggested improvements
- **WhatsApp order button** (already added): many customers in Pakistan prefer ordering on WhatsApp. Put the real number in `site.config.ts`.
- **Real photos and reviews**: screenshots or video reviews from real customers build trust.
- **Meta Pixel / Google Analytics**: if you will run Facebook/Instagram ads, add the pixel in `index.html`.
- **SEO**: update the title/description in `index.html` for the real brand, and add the domain to Google Search Console.
- **Later**: as orders grow, add an admin panel with Firebase/Supabase, or a payment gateway like JazzCash/Easypaisa/Safepay.
- **Favicon**: `index.html` uses `images/logo.png` as the favicon; you can make a small square icon if you prefer.
