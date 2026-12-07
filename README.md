# Ed International Ministries: invitation site

A small static site that invites people to the church and sends them to the
Instagram, TikTok and YouTube pages, and shows the service times and
where to find the church. It has no framework. English and Swahili
are built in, and the site opens in Swahili for visitors whose phone is set to
Swahili.

## Structure

```
src/index.html              page
src/assets/js/content.js    EDIT THIS: social links, welcome video, service times,
                            phones, map link, landmark, photos, "New here" answers
src/assets/js/i18n/         en.js and sw.js, all the words on the page
src/assets/js/*.js          one small file per feature (schedule, contact, location ...)
src/assets/js/about.js      "About us" section and closing band (data: about in content.js)
src/assets/js/about-icons.js  the six pillar icons (inline SVG, stroke only)
src/assets/js/stagger-reveal.js  gold rules, value cards and closing band reveal
src/assets/js/icon-draw.js  pillar icons drawing themselves once
src/assets/js/back-to-top.js, hero-intro.js  back to top button, tagline writing effect
src/assets/js/hero-photo.js, photo-band.js  hero photo alt text and focus, wide photo band
src/assets/css/             styles, one file per feature (about.css, about-motion.css ...)
src/assets/img/             images, including location-poster-v2.webp
src/assets/video/           location-v2.mp4 (the "Our Location" video)
scripts/build.mjs           copies src to dist and generates the QR codes
vercel.json                 Vercel settings and security headers
```

Everything is edited in `src/assets/js/content.js`. A section with no data is
hidden completely.

## About us

`about` in `content.js` holds the vision, mission, six core values, six pillars (an `icon` key and a bilingual `label`) and the closing
line. Each block hides when its data is empty, and the whole section hides when
every block is empty. `showReason: false` keeps the "reason" text in the data
but off the page; set it to `true` to show it under the mission. `pillarsTitle`
adds a heading above the pillars when it has text. The closing line shows the
English text in both languages while its Swahili text is empty.

## Service times

`visit.schedule` lists the days shown in the "Service times" section. The day
marked `featured: true` is shown first as the large card, with its `main`
service and its `slots` underneath. Write times in English style
(`"7:30 to 11 AM"`, `"3 to 4 PM"`); the Swahili page converts the words
automatically. The same data feeds the opening hours that search engines read.

```js
{
  day: { en: "Tuesday", sw: "Jumanne" },
  slots: [
    { time: "3 to 4 PM", label: { en: "Prayers for the Sick and Needy", sw: "Kuwaombea Wagonjwa/Wahitaji" } },
  ],
},
```

## Phones

`visit.phones` is a list of numbers in international format with no spaces.
They show as "Call us" buttons, in the footer, and the first one is used by the
"Call" button on the phone action bar.

```js
phones: ["+255683112244", "+255745886591"],
```

## Tell us you are coming and prayer requests (WhatsApp)

Two optional buttons appear in the "Service times" section. Each one opens a
WhatsApp chat with your message already typed in, and each one shows only when
the number is filled in and its message has text in the page language. Use
digits only, in international format, with no plus sign or spaces. Use a number
that is really on WhatsApp. The phone numbers under `visit.phones` are never
turned into WhatsApp links.

```js
whatsapp: {
  number: "255700000000",
  comingMessage: { en: "Hello, I am coming this Sunday.", sw: "Habari, nakuja Jumapili hii." },
  prayerMessage: { en: "Hello, please pray for me.", sw: "Habari, tafadhali niombee." },
},
```

## Directions and landmark

`visit.mapsUrl` is the link behind every "Get directions" button. It must start
with `https://`. Replace it if the pin on Google Maps ever changes. If it is
empty or invalid, the buttons are hidden.

`visit.landmark` is one optional line shown under the address in "Our Location":

```js
landmark: { en: "Next to the market", sw: "Karibu na soko" },
```

## Videos and poster

- Welcome video: `src/assets/video/welcome-v2.mp4` with its cover picture
  `src/assets/img/welcome-poster.webp`, both 576 x 1024 (vertical 9:16). The
  video is only downloaded after a visitor taps play. Settings are in
  `welcomeVideo` in `content.js`. An empty `src` removes the whole video block.
  `youtubeUrl` is the link behind the "Watch on YouTube" button.
  `caption` is an optional line under the video with the speaker's name and
  role. It is hidden while `name` is empty.

  ```js
  caption: { name: "Name of the speaker", role: { en: "Pastor", sw: "Mchungaji" } },
  ```

  ```js
  welcomeVideo: {
    src: "/assets/video/welcome-v2.mp4",
    poster: { src: "/assets/img/welcome-poster.webp", width: 576, height: 1024, alt: { en: "...", sw: "..." } },
    width: 576,
    height: 1024,
    captions: [],
    youtubeUrl: "https://youtube.com/shorts/xeN4KTmcri0",
  },
  ```

- `durationSeconds` (for example `56`) shows the length as "0:56" in the corner of
  the cover and in the spoken button label. Remove it to hide the badge.
- Captions (optional): save a WebVTT file in `src/assets/video/` for each
  language and list it in `captions`. The one matching the page language is
  switched on. Leave the list empty for no captions. To get them from YouTube,
  open YouTube Studio, go to Subtitles, download the file as `.vtt`, save it in
  `src/assets/video/` and add it to `captions`.

  ```js
  captions: [
    { lang: "en", label: "English", src: "/assets/video/welcome-en.vtt" },
    { lang: "sw", label: "Kiswahili", src: "/assets/video/welcome-sw.vtt" },
  ],
  ```

  A `.vtt` file looks like this:

  ```
  WEBVTT

  00:00:01.000 --> 00:00:04.000
  Welcome to Ed International Ministries.
  ```

- Location video: `src/assets/video/location-v2.mp4`, with its cover picture
  `src/assets/img/location-poster-v2.webp`, both 720 x 1160. If the size ever
  changes, update `width` and `height` on the `<video>` tag in `src/index.html`.
- `/assets/video/*` is cached for a year, and so are the images. A replaced
  video or poster must always get a new file name, and the name must be updated
  in `src/index.html` or `content.js`, otherwise returning visitors keep the old one.

## Praise and Worship video

The "Praise & Worship" section sits after "Service times". It plays
`src/assets/video/worship-reel.mp4` with its cover picture
`src/assets/img/worship-poster.webp`, both 720 x 1280 (vertical 9:16). The video
is 32 seconds long and about 4.8 MB. It is only downloaded after a visitor
taps play. An empty `src` hides the section.
`captions` and `durationSeconds` work the same way as for the welcome video.

```js
worshipVideo: {
  src: "/assets/video/worship-reel.mp4",
  poster: { src: "/assets/img/worship-poster.webp", width: 720, height: 1280, alt: { en: "...", sw: "..." } },
  width: 720,
  height: 1280,
  durationSeconds: 32,
  captions: [],
},
```

Videos are cached for a year, so a replaced video or poster must get a new
file name, and the new name must be written in `content.js`.

## Photos

The "Photos" section shows the pictures in `photos`. Leave the list empty to
hide the section. Tapping a photo opens it large, with Previous, Next and Close
buttons, arrow keys and swiping.

```js
photos: [
  {
    src: "/assets/img/gallery-1.webp",
    width: 1080,
    height: 586,
    alt: { en: "The congregation worshipping", sw: "Waumini wakiabudu" },
    focus: "50% 25%",
  },
],
```

- `src`: path of the picture inside `src/assets/img/`.
- `width` and `height`: the real size of the file in pixels.
- `alt`: a short, meaningful description in both languages. It is also the caption.
- `focus` (optional): which part of the picture stays in view when it is cropped
  into a tile, as `"horizontal% vertical%"`. The default is `"50% 35%"`, which
  keeps heads in frame. Use a smaller second number (for example `"50% 15%"`) to
  show more of the top, or a larger one to show more of the bottom.

To add a photo, copy the file into `src/assets/img/`, then add one more entry.
The first photo is shown largest. Four to six photos look best, and up to twelve
are laid out without gaps. Export each photo 1080 pixels wide as WebP.

## New here

`newHere` holds questions and answers for first-time visitors. The section
"New here?" appears only when the list has items. Write only what the church has
confirmed. When it has items, "New here?" is added to the footer links.

```js
newHere: [
  { q: { en: "What should I wear?", sw: "Nivae nini?" }, a: { en: "...", sw: "..." } },
],
```

## Phone bottom bar

On phones, the bar with "Directions" and "Call" appears only after the top of
the page (the hero) has scrolled out of view, so it never repeats the hero
button. It stays hidden without JavaScript.

## Footer

The footer is built from the same data as the rest of the page: `socials`,
`visit.phones`, `visit.mapsUrl` and the featured day in `visit.schedule`. A
group with no data disappears. Facebook is listed in `socials` with an empty
`url`; it stays hidden until you paste a full https address there. The three social links are also written in
`src/index.html` for visitors without JavaScript, so change them there too if a
link ever changes.

## Hero photo

`hero` in `content.js` sets an optional full-width photo behind the hero: `image`
(a JPEG path), `width`, `height`, `widths` (sizes of the `name-640.jpg` style copies), `imageAlt` (English and Swahili) and
`focalPoint` (for example `"50% 30%"`, the part kept in view on phones).

The photo is used only when its source is at least 1600 pixels wide and
`width` says so. The hero uses `eim-hero-hands-raised` (2160 px wide). With an empty `image` it is the teal gradient. The
layout (at least 88% of the screen height, text at the bottom on phones, dark
overlay on the photo) is the same either way. To add a sharp original, save it
under a new file name such as `hero-2.jpg`; if `hero-2.webp` or `hero-2.avif` sit
next to it they are used first. Then set `image`, `width` and `height`. The build
writes the `<picture>` and the preload tag. Leave `imageAlt` empty if the photo
is only decoration.

On wide screens (1360 px and up) the photo fills the right 70% of the hero and
fades into teal on the left, so the text never sits on the face; below that the photo
is a band at the top with the text underneath. `focalPoint` is `"66% 0%"`: it keeps the
top of the photo (the raised hands) in view and picks which side is kept on phones.
The welcome video and the welcome paragraph share one band right after the hero.
The Location video is set in `locationVideo` and starts only when the play button is
pressed; its controls appear after that.

## Photo band

`photoBand` in `content.js` is the wide people photo above "Photos": `image`
(the largest JPEG), `width`, `height`, `widths`, `alt`, optional `caption` and
`focalPoint` (`"50% 23%"` keeps the baked-in logo fully in view). For each width in `widths` below the full width, keep
`name-640.webp` and `name-640.jpg` beside `name.webp` and `name.jpg` (the full
size). A caption, when given, gets a soft dark overlay; an empty caption hides.
An empty `image` hides the band. To swap it, add the files under new names (images
and videos are cached for a year, so a reused name would keep showing the old one)
and change `image`. The same rule applies to a replaced video in `/assets/video/`.

## Hero buttons

The gold button in the hero is "Get directions" (it opens `visit.mapsUrl`).
If `mapsUrl` is empty or invalid it becomes "Service times", and it is hidden
if there is no schedule either. The second link is "Follow us".

## Keeping the site fresh

- Every six months, check the service times, phone numbers, photos and the
  Google Maps link.
- Remove anything that is out of date instead of leaving it.
- Ask someone who has never visited the church to try the site on a phone, and
  note where they get stuck.
- When you replace a video or a photo, save it under a new file name. Files are
  cached for a year, so the same name would keep showing the old one.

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

## Swahili to review

Added in this round (please have someone from the church read them):

- Labels: "Kuhusu sisi", "Dira", "Dhamira", "Misingi Yetu", "Mikakati yetu".
- Vision, mission and the optional reason text.
- Core values: Maisha Yanayomtazama Kristo; Uanafunzi wa Familia, Kweli ya Biblia; Mahusiano ya Makusudi Yanayojengwa juu ya Kristo; Kuishi Kimisheni, Agizo Kuu; Uongozi wa Utumishi; Mabadiliko Yanayoongozwa na Roho.
- Pillars: Meza ya Bwana, Ukuaji, Ubatizo, Uanafunzi, Roho, Misheni.
- Follow us QR toggle: "Ficha msimbo wa QR".
- Location video play button: "Cheza video ya mahali".
- Photo alt texts (in `content.js`): "Mchungaji akiomba kwenye mimbari"; "Mwabudu akiwa ameinua mikono wazi, akiimba kwa furaha wakati wa ibada"; "Mpiga ngoma akipiga wakati wa ibada"; "Waabudu wakikumbatiana na kuomba pamoja"; "Mshiriki wa timu ya ibada akipiga ngoma ya konga wakati wa ibada"; "Kiongozi wa ibada akiimba huku ameinua mkono mmoja"; "Kiongozi wa ibada akiimba kwa kutumia kipaza sauti".

## Fields still empty and hidden

- `visit.landmark` (Location landmark line)
- `about.pillarsTitle` (heading above the pillars)
- `about.closing.text.sw` (the English text is shown instead)
- `socials` entry `facebook`: its `url` and `handle`

## Notes

- The Swahili text is a first translation, including the Swahili versions of the times ("asubuhi", "alasiri"). Please have someone from the church read it.
- English wording follows the Instagram page.
- The QR codes are plain and have no logo. They never expire.
