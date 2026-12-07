# About us: "Our strategies" backup

The disclosure was removed from the site. Everything needed to restore it is here.

## Data (was `site.about.strategies` in `src/assets/js/content.js`, after `values`)

```js
    strategies: [
      { en: "Family Discipleship Training", sw: "Mafunzo ya Uanafunzi wa Familia" },
      { en: "Community-Building Initiatives", sw: "Miradi ya Kujenga Jamii" },
      {
        en: "Biblical Education and Leadership Development",
        sw: "Elimu ya Biblia na Ukuzaji wa Viongozi",
      },
      { en: "Missional Living Programs", sw: "Programu za Maisha ya Kimisheni" },
      {
        en: "Digital Engagement and Resource Hub",
        sw: "Ushirikiano wa Kidijitali na Kituo cha Rasilimali",
      },
      {
        en: "Partnership and Church Collaboration",
        sw: "Ushirikiano na Makanisa Mengine",
      },
      {
        en: "Outreach and Impact Evaluation",
        sw: "Huduma ya Nje na Tathmini ya Athari",
      },
    ],
```

## Label and i18n keys

Both keys sat inside `aboutUs` in the dictionaries.

- `src/assets/js/i18n/en.js`: `strategies: "Our strategies"`
- `src/assets/js/i18n/sw.js`: `strategies: "Mikakati yetu"` (Swahili, for church review)

## How to restore

1. Paste the list back into `content.js` as `strategies` inside `about`.
2. Add the two i18n keys back inside `aboutUs`.
3. In `about.js`, add a `renderStrategies(block, lang)` that builds one `li` per
   non-empty strategy (English text with Swahili fallback, as `text()` does),
   hides the block when the list is empty, and include it in the `shown` array
   in `renderAbout`.
4. In `index.html`, add after the pillars block a native `details` with a `summary`
   (label from `aboutUs.strategies`) and an ordered list `ol` for the items, and
   link a stylesheet for it (it was `about-strategies.css`: bordered summary at
   least 48px tall, numbered rows in a gold column, two CSS columns from 900px,
   opacity-only fade on open, no motion under reduced motion).
5. Add the Swahili strings above back to the README "Swahili to review" list.
