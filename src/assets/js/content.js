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
    {
      id: "facebook",
      name: "Facebook",
      handle: "",
      url: "",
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
  hero: {
    image: "/assets/img/eim-hero-hands-raised.jpg",
    width: 2160,
    height: 1412,
    widths: [640, 1024, 1600, 2160],
    imageAlt: { en: "", sw: "" },
    focalPoint: "66% 0%",
  },
  locationVideo: {
    src: "/assets/video/location-v2.mp4",
    poster: {
      src: "/assets/img/location-poster-v3.webp",
      width: 720,
      height: 1080,
      alt: { en: "", sw: "" },
    },
    width: 720,
    height: 1160,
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
    mapsUrl: "https://maps.app.goo.gl/3e5H9AL9rEVdc41AA",
    landmark: { en: "", sw: "" },
  },
  about: {
    vision: {
      en: "Empowering families to become the foundational church, living out the Great Commission as instructed in Matthew 28:19-20.",
      sw: "Kuwezesha familia kuwa kanisa la msingi, zikiishi Agizo Kuu kama lilivyoagizwa katika Mathayo 28:19-20.",
    },
    mission: {
      en: "We equip families to grow in faith, build strong communities, and share God's love through intentional discipleship-raising followers of Christ who impact the world with hope, truth, and service.",
      sw: "Tunazijenga familia ili zikue katika imani, zijenge jamii imara, na kushiriki upendo wa Mungu kupitia uanafunzi wa makusudi, tukilea wafuasi wa Kristo wanaoleta matokeo duniani kwa tumaini, kweli na huduma.",
    },
    showReason: false,
    reason: {
      en: "Ed International Ministries exists to equip families to live out the love of Jesus and the Great Commission starting at home and impacting the world through faith, truth, and service.",
      sw: "Ed International Ministries ipo ili kuzijenga familia kuishi upendo wa Yesu na Agizo Kuu, kuanzia nyumbani na kuathiri ulimwengu kupitia imani, kweli na huduma.",
    },
    values: [
      { en: "Christ-Centered Living", sw: "Maisha Yanayomtazama Kristo" },
      { en: "Family Discipleship, Biblical Truth", sw: "Uanafunzi wa Familia, Kweli ya Biblia" },
      {
        en: "Intentional Christ-based Relationships",
        sw: "Mahusiano ya Makusudi Yanayojengwa juu ya Kristo",
      },
      { en: "Missional Living the Great Commission", sw: "Kuishi Kimisheni, Agizo Kuu" },
      { en: "Servant Leadership", sw: "Uongozi wa Utumishi" },
      { en: "Spirit-Led Transformation", sw: "Mabadiliko Yanayoongozwa na Roho" },
    ],
    pillarsTitle: { en: "", sw: "" },
    pillars: [
      { icon: "cup", label: { en: "Communion", sw: "Meza ya Bwana" } },
      { icon: "leaves", label: { en: "Growth", sw: "Ukuaji" } },
      { icon: "waves", label: { en: "Baptism", sw: "Ubatizo" } },
      { icon: "book", label: { en: "Discipleship", sw: "Uanafunzi" } },
      { icon: "flame", label: { en: "Spirit", sw: "Roho" } },
      { icon: "dove", label: { en: "Missions", sw: "Misheni" } },
    ],
    closing: { text: { en: "Jehovah Is God", sw: "" }, reference: "Joshua 22:34" },
  },
  whatsapp: {
    number: "",
    comingMessage: { en: "", sw: "" },
    prayerMessage: { en: "", sw: "" },
  },
  newHere: [],
  photos: [
    {
      src: "/assets/img/eim-joy-clean.jpg",
      width: 1080,
      height: 717,
      widths: [640, 1024, 1080],
      focalPoint: "45% 30%",
      alt: {
        en: "Worshipper with open arms, singing in joy during a service",
        sw: "Mwabudu akiwa ameinua mikono wazi, akiimba kwa furaha wakati wa ibada",
      },
    },
    {
      src: "/assets/img/eim-pastor-pulpit.jpg",
      width: 1080,
      height: 712,
      widths: [640, 1024, 1080],
      focalPoint: "50% 30%",
      alt: {
        en: "Pastor praying at the pulpit",
        sw: "Mchungaji akiomba kwenye mimbari",
      },
    },
    {
      src: "/assets/img/eim-embrace.jpg",
      width: 1080,
      height: 715,
      widths: [640, 1024, 1080],
      focalPoint: "62% 35%",
      alt: {
        en: "Worshippers embracing and praying together",
        sw: "Waabudu wakikumbatiana na kuomba pamoja",
      },
    },
    {
      src: "/assets/img/gallery-3.jpg",
      width: 1080,
      height: 586,
      widths: [640, 1024, 1080],
      focalPoint: "40% 25%",
      alt: {
        en: "Congregation praising and dancing during worship",
        sw: "Waumini wakisifu na kucheza wakati wa ibada",
      },
    },
    {
      src: "/assets/img/eim-raised.jpg",
      width: 1080,
      height: 716,
      widths: [640, 1024, 1080],
      focalPoint: "55% 35%",
      alt: {
        en: "Worship leader singing with one hand raised",
        sw: "Kiongozi wa ibada akiimba huku ameinua mkono mmoja",
      },
    },
    {
      src: "/assets/img/eim-drummer-plaid.jpg",
      width: 1080,
      height: 710,
      widths: [640, 1024, 1080],
      focalPoint: "62% 35%",
      alt: {
        en: "Drummer playing during a service",
        sw: "Mpiga ngoma akipiga wakati wa ibada",
      },
    },
    {
      src: "/assets/img/gallery-5.jpg",
      width: 1080,
      height: 586,
      widths: [640, 1024, 1080],
      focalPoint: "45% 30%",
      alt: {
        en: "Worshippers lifting their hands in prayer",
        sw: "Waabudu wakiinua mikono kwa maombi",
      },
    },
    {
      src: "/assets/img/eim-singer.jpg",
      width: 1080,
      height: 705,
      widths: [640, 1024, 1080],
      focalPoint: "68% 30%",
      alt: {
        en: "Worship leader singing with a microphone",
        sw: "Kiongozi wa ibada akiimba kwa kutumia kipaza sauti",
      },
    },
    {
      src: "/assets/img/gallery-4.jpg",
      width: 1080,
      height: 586,
      widths: [640, 1024, 1080],
      focalPoint: "65% 40%",
      alt: {
        en: "Worship leaders singing and praying at the front",
        sw: "Waongoza ibada wakiimba na kuomba mbele",
      },
    },
    {
      src: "/assets/img/eim-drummer.jpg",
      width: 1080,
      height: 703,
      widths: [640, 1024, 1080],
      focalPoint: "35% 25%",
      alt: {
        en: "Worship team member playing the conga drum during a service",
        sw: "Mshiriki wa timu ya ibada akipiga ngoma ya konga wakati wa ibada",
      },
    },
    {
      src: "/assets/img/gallery-2.jpg",
      width: 1080,
      height: 586,
      widths: [640, 1024, 1080],
      focalPoint: "60% 40%",
      alt: {
        en: "Young worshippers praying with eyes closed",
        sw: "Vijana wakiomba kwa macho yamefumba",
      },
    },
    {
      src: "/assets/img/gallery-1.jpg",
      width: 1080,
      height: 586,
      widths: [640, 1024, 1080],
      focalPoint: "52% 30%",
      alt: {
        en: "A smiling member of the congregation among children and worshippers",
        sw: "Mshiriki wa kanisa akitabasamu kati ya watoto na waabudu",
      },
    },
  ],
};
