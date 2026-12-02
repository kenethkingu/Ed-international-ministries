# Ed International Ministries: invitation site

A small static site that invites people to the church and sends them to the
Instagram, TikTok and YouTube pages. It has no framework. English and Swahili
are built in, and the site opens in Swahili for visitors whose phone is set to
Swahili.

## Structure

```
src/index.html            page
src/assets/js/content.js  EDIT THIS: social links and visit details
src/assets/js/i18n/       en.js and sw.js, all the words on the page
src/assets/css/           styles
scripts/build.mjs         copies src to dist and generates the QR codes
vercel.json               Vercel settings and security headers
```

## Adding service times, address and phone

Open `src/assets/js/content.js` and fill in `visit`. The "Visit us" section
appears by itself once there is something in it:

```js
visit: {
  times: [
    { label: { en: "Sunday Service", sw: "Ibada ya Jumapili" }, time: "9:00 AM" },
  ],
  address: "Street name, Boko, Dar es Salaam",
  mapsUrl: "https://maps.google.com/?q=...",
  whatsapp: "+255 7XX XXX XXX",
},
```

## Deploy to Vercel

1. Put this folder in a GitHub repository.
2. In Vercel choose "Add New Project" and import the repository. No settings
   need changing; `vercel.json` already has them.
3. After the first deploy, open the site. The QR code in the "Invite" section
   already points at your live address (including a custom domain, if you add one).
4. Download that QR from the page and print it for posters and flyers.

## Preview on your computer

```
npm install
npm run build
npx serve dist
```

Optional: set `SITE_URL` (for example `https://eim.or.tz`) if the QR code,
share image and sitemap should use a different address.

## Notes

- The Swahili text is a first translation. Please have someone from the church read it.
- English wording follows the Instagram page.
- The QR codes are plain and have no logo. They never expire.
