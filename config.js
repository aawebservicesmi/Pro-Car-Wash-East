// ============================================================
// BUSINESS CONFIG — PRO CAR WASH EAST
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "automotive",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Pro Car Wash East",
    shortName: "Pro East",
    tagline: "Professional Car Care & Detailing",
    description:
      "Pro Car Wash East is a premier car wash facility in Troy, Michigan, specializing in exterior cleaning and detailing for vehicles. We offer automated and manual wash services for a comprehensive clean.",
    type: "service",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#0a1628",
    secondaryColor: "#1a365d",
    accentColor: "#e53e3e",
    textDark: "#1a202c",
    textLight: "#f7fafc",
    bgLight: "#edf2f7",
    fontHeading: "Bebas Neue",
    fontBody: "Lato",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 555-0199",
    phoneRaw: "2485550199",
    email: "info@procarwasheast.com",
    address: {
      street: "Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { days: "Saturday", time: "8:00 AM – 6:00 PM" },
    { days: "Sunday", time: "9:00 AM – 5:00 PM" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: {
    heroVideo: "",
  },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Getting your shine on...",
    logoText: "PCE",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Professional", "Car", "Care", "Detailing"],
    title: "Pro Car Wash East",
    titleEmoji: "🚗",
    description:
      "Get your vehicle sparkling clean with our professional car wash and detailing services. Fast, thorough, and affordable.",
    stats: [
      { number: 89, label: "Reviews" },
      { number: 20, label: "Search Rank" },
    ],
    primaryBtn: {
      label: "Get a Wash",
      href: "#contact",
    },
    secondaryBtn: {
      label: "Our Services",
      href: "#services",
    },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Complete Car Care",
    description:
      "From basic exterior washes to full detailing packages, we have your car covered.",
    ctaLabel: "Get Started →",
    ctaHref: "#contact",

    items: [
      {
        name: "Exterior Wash",
        description:
          "High-pressure wash, soap, rinse, and hand-dry for a brilliant shine.",
        badge: "Most Popular",
      },
      {
        name: "Interior Detailing",
        description:
          "Vacuuming, wipe-down, and interior cleaning for a fresh cabin.",
        badge: "",
      },
      {
        name: "Full Detail Package",
        description:
          "Complete exterior and interior detailing for like-new condition.",
        badge: "Best Value",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Quality You Can See",
    badgeNumber: "01",
    badgeText: "Satisfaction Guaranteed",
    imageAlt: "Car being washed",

    features: [
      {
        icon: "💧",
        title: "High-Pressure Wash",
        description:
          "Powerful cleaning that removes dirt, grime, and road salt.",
      },
      {
        icon: "🧽",
        title: "Hand Drying",
        description: "Careful hand drying to prevent water spots and streaks.",
      },
      {
        icon: "✨",
        title: "Tire Shine",
        description: "Premium tire dressing for that showroom finish.",
      },
      {
        icon: "🧹",
        title: "Interior Care",
        description: "Thorough interior cleaning for a spotless cabin.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "About Us",
    heading: "Your Car Deserves the Best",

    paragraphs: [
      "Pro Car Wash East has been serving the Troy community with professional car care services. We're committed to providing the highest quality wash and detailing at affordable prices.",
      "Our team takes pride in every vehicle that comes through our doors. We use premium products and proven techniques to deliver outstanding results every time.",
    ],

    quote: '"A clean car is a happy car."',

    quoteTranslation: "We treat every vehicle like it's our own.",

    pullQuote:
      "We don't just wash cars; we restore that new-car feeling with every detail.",

    pullQuoteAuthor: "Pro Car Wash East Team",

    ctaLabel: "Visit Us Today",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Wash Packages",

    cards: [
      {
        emoji: "🚿",
        title: "Express Wash",
        body: "Quick exterior wash for a fast, affordable clean.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },

      {
        emoji: "✨",
        title: "Deluxe Detail",
        body: "Comprehensive interior and exterior detailing package.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },

      {
        emoji: "🛡️",
        title: "Protection Packages",
        body: "Wax, sealant, and paint protection for lasting shine.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "Best car wash in Troy! My car has never looked better. Fast, friendly, and thorough.",
    source: "Happy Customer",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",

    items: [
      {
        label: "First Wash",
        detail: "50% off your first visit",
      },
      {
        label: "Monthly Pass",
        detail: "Unlimited washes for one low price",
      },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Pro Car Wash East — Professional Car Care & Detailing",
    copyright: "All rights reserved.",

    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};
