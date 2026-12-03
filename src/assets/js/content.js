export const site = {
  name: "Ed International Ministries",
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@edintministries",
      url: "https://www.instagram.com/edintministries/",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@ed.international2",
      url: "https://www.tiktok.com/@ed.international2",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "@EdInternationalMinistries",
      url: "https://www.youtube.com/@EdInternationalMinistries",
    },
  ],
  welcomeVideo: {
    src: "/assets/video/welcome-v2.mp4",
    poster: {
      src: "/assets/img/welcome-poster.webp",
      width: 576,
      height: 1024,
      alt: {
        en: "A member of Ed International Ministries welcoming visitors",
        sw: "Mshiriki wa Ed International Ministries akiwakaribisha wageni",
      },
    },
    width: 576,
    height: 1024,
    durationSeconds: 56,
    captions: [],
    caption: { name: "", role: { en: "", sw: "" } },
    youtubeUrl: "https://youtube.com/shorts/xeN4KTmcri0",
  },
  worshipVideo: {
    src: "/assets/video/worship-reel.mp4",
    poster: {
      src: "/assets/img/worship-poster.webp",
      width: 720,
      height: 1280,
      alt: {
        en: "Worship leaders and the congregation praising together",
        sw: "Waongoza ibada na waumini wakisifu pamoja",
      },
    },
    width: 720,
    height: 1280,
    durationSeconds: 32,
    captions: [],
  },
  visit: {
    schedule: [
      {
        day: { en: "Sunday", sw: "Jumapili" },
        featured: true,
        main: {
          time: "7:30 to 11 AM",
          label: { en: "Sunday Main Service", sw: "Ibada Kuu ya Jumapili" },
        },
        slots: [
          { time: "7:30 AM", label: { en: "Prayers", sw: "Maombi" } },
          { time: "8 to 9 AM", label: { en: "Sunday School", sw: "Sunday School" } },
          { time: "9 to 10 AM", label: { en: "Praise Service", sw: "Ibada ya Sifa" } },
          {
            time: "10 to 11 AM",
            label: { en: "Teaching of the Word of God", sw: "Fundisho la Neno la Mungu" },
          },
        ],
      },
      {
        day: { en: "Tuesday", sw: "Jumanne" },
        slots: [
          {
            time: "3 to 4 PM",
            label: { en: "Prayers for the Sick and Needy", sw: "Kuwaombea Wagonjwa/Wahitaji" },
          },
        ],
      },
      {
        day: { en: "Wednesday", sw: "Jumatano" },
        slots: [
          {
            time: "4 to 6 PM",
            label: { en: "Bible Study", sw: "Mafundisho ya Neno la Mungu" },
          },
        ],
      },
      {
        day: { en: "Friday", sw: "Ijumaa" },
        slots: [{ time: "4 to 6 PM", label: { en: "Friday Prayers", sw: "Maombi" } }],
      },
      {
        day: { en: "Saturday", sw: "Jumamosi" },
        slots: [
          { time: "1 to 4 PM", label: { en: "Praise & Worship", sw: "Sifa na Kuabudu" } },
        ],
      },
    ],
    phones: ["+255683112244", "+255745886591", "+255652585455"],
    mapsUrl: "https://maps.app.goo.gl/FaicGDkUBHog1wge8",
    landmark: { en: "", sw: "" },
  },
  whatsapp: {
    number: "",
    comingMessage: { en: "", sw: "" },
    prayerMessage: { en: "", sw: "" },
  },
  verse: { text: { en: "", sw: "" } },
  newHere: [],
  photos: [
    {
      src: "/assets/img/gallery-1.webp",
      width: 1080,
      height: 586,
      alt: {
        en: "A smiling member of the congregation among children and worshippers",
        sw: "Mshiriki wa kanisa akitabasamu kati ya watoto na waabudu",
      },
    },
    {
      src: "/assets/img/gallery-2.webp",
      width: 1080,
      height: 586,
      alt: {
        en: "Young worshippers praying with eyes closed",
        sw: "Vijana wakiomba kwa macho yamefumba",
      },
    },
    {
      src: "/assets/img/gallery-3.webp",
      width: 1080,
      height: 586,
      alt: {
        en: "Congregation praising and dancing during worship",
        sw: "Waumini wakisifu na kucheza wakati wa ibada",
      },
    },
    {
      src: "/assets/img/gallery-4.webp",
      width: 1080,
      height: 586,
      alt: {
        en: "Worship leaders singing and praying at the front",
        sw: "Waongoza ibada wakiimba na kuomba mbele",
      },
    },
    {
      src: "/assets/img/gallery-5.webp",
      width: 1080,
      height: 586,
      alt: {
        en: "Worshippers lifting their hands in prayer",
        sw: "Waabudu wakiinua mikono kwa maombi",
      },
    },
  ],
};
