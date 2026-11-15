// English content. The Korean version lives in ko.ts and must keep the same shape.
// Shared values (contact details, links, cover images) are set here only.
// Items marked `pending: true` are shown only as placeholders until verified.

export const site = {
  name: "Yangrae Cho",
  nameKorean: "조양래",
  title: "Music Producer · DJ · Creative Professional",
  location: "Seoul, South Korea",
  copyrightYear: "2026",
  url: "https://example.com", // set to the live domain before launch
  description:
    "Yangrae Cho is a Seoul-based music producer, DJ and creative professional with international experience across music production, live performance, artist collaborations and creative projects.",
  heroHeadline: "Bridging Music, Culture and Creative Ideas.",
  heroText:
    "Music producer, DJ and creative professional working across music production, international projects, live experiences and creative collaborations. Based in Seoul, with a professional background spanning London and Europe.",
  // Leave empty until real values are available. Empty values render as placeholders.
  contact: {
    email: "prod.yangrae@gmail.com",
    instagram: "https://www.instagram.com/prod.yangrae/",
    instagramHandle: "@prod.yangrae",
    linkedin: "https://www.linkedin.com/in/yang-rae-cho-0293b01a4/",
    linkedinName: "Yang Rae Cho",
    // No dedicated VibeLab site yet, so this points to the VibeLab Instagram.
    vibelab: "https://www.instagram.com/vibe_lab_music/",
    vibelabHandle: "@vibe_lab_music",
    musicLinks: [] as { label: string; href: string }[],
  },
  cvHref: "", // Only set when a real CV file exists in /public
  // Photographs under /public/images. Leave a value empty to show a placeholder.
  images: {
    hero: "/images/hero.jpg",
    performance: "/images/performance.jpg",
    novation: "/images/ableton-session.jpg",
  },
};

export type Credit = {
  id: string;
  artist: string;
  title: string;
  role: string;
  year?: string;
  note?: string;
  cover?: string; // path under /public, e.g. "/images/joeboy-summer-bounce.jpg"
  link?: string;
  pending?: boolean;
};

export const musicCredits: Credit[] = [
  {
    id: "blaq-jerzee-summer-bounce",
    artist: "Blaq Jerzee",
    title: "Summer Bounce (feat. Joeboy)",
    role: "Music Production",
    cover: "/images/covers/summer-bounce.jpg",
  },
  {
    id: "jaz-karis-dangerous",
    artist: "Blaq Jerzee & Jaz Karis",
    title: "Dangerous",
    role: "Music Production",
    cover: "/images/covers/dangerous.jpg",
  },
  {
    id: "kyle-whos-taking-you-home",
    artist: "KYLE",
    title: "Who's Taking You Home (Tinashe)",
    role: "Guitar",
    note: "Official credit",
    cover: "/images/covers/whos-taking-you-home.jpg",
  },
  {
    id: "mantra-of-the-cosmos-domino-bones",
    artist: "Mantra of the Cosmos",
    title: "Domino Bones (Gets Dangerous)",
    role: "Assistant Engineer",
    cover: "/images/covers/domino-bones.jpg",
  },
  {
    id: "chillmonday-wish",
    artist: "Chillmonday",
    title: "Wish",
    role: "Original artist release",
    cover: "/images/covers/wish.jpg",
    year: "2023",
  },
  {
    id: "chillmonday-anything-can-happen",
    artist: "Chillmonday & Tamara Canada",
    title: "Anything Can Happen",
    role: "Original artist release",
    cover: "/images/covers/anything-can-happen.jpg",
    year: "2022",
  },
];

// Secondary credits, shown in the expandable discography.
export const secondaryCredits: Credit[] = [
  {
    id: "chillmonday-tamara-canada-drunk-texting",
    artist: "Chillmonday & Tamara Canada",
    title: "Drunk Texting",
    role: "Music Production",
  },
  {
    id: "chillmonday-on-my-mind",
    artist: "Chillmonday",
    title: "On My Mind",
    role: "Music Production",
  },
  {
    id: "kly-murumba-pitch-mafikizolo-hello",
    artist: "KLY, Murumba Pitch, Mafikizolo",
    title: "Hello",
    role: "Music Production",
  },
  {
    id: "knyda-ungodly-hours",
    artist: "KÑYDA",
    title: "Ungodly Hours",
    role: "Music Production",
  },
  {
    id: "knyda-like-you",
    artist: "KÑYDA",
    title: "Like You",
    role: "Music Production",
  },
  {
    id: "knyda-say-you-love-me",
    artist: "KÑYDA",
    title: "Say You Love Me",
    role: "Music Production",
  },
  {
    id: "adelina-adore-it",
    artist: "Adelina",
    title: "Adore It",
    role: "Music Production",
  },
  {
    id: "adelina-all-for-one",
    artist: "Adelina",
    title: "All for One",
    role: "Music Production",
  },
  {
    id: "adelina-your-company",
    artist: "Adelina",
    title: "Your Company",
    role: "Music Production",
  },
  {
    id: "malcolm-sika-deva-the-venice-derniere-danse",
    artist: "Malcolm, Sika Deva, The Venice",
    title: "Dernière danse",
    role: "Music Production",
  },
  {
    id: "gr3ywxlf-noheroes",
    artist: "GR3YWXLF",
    title: "NOHEROES",
    role: "Music Production",
  },
  {
    id: "gesture-b-jyun-brown",
    artist: "Gesture, B JYUN.",
    title: "Brown",
    role: "Music Production",
  },
  {
    id: "jisu-ryu-till-forever",
    artist: "Jisu Ryu",
    title: "Till Forever",
    role: "Music Production",
  },
  {
    id: "mac-james-yangrae-havana",
    artist: "Mac James, YangRae",
    title: "Havana",
    role: "Music Production",
  },
  {
    id: "aleecya-toxic",
    artist: "Aleecya",
    title: "Toxic",
    role: "Music Production",
  },
  {
    id: "the-gil",
    artist: "The Gil",
    title: "Short Film",
    role: "Music Arrangement",
  },
  {
    id: "novation-launchpad-sample-pack",
    artist: "Novation Launchpad",
    title: "Amapiano / Afrobeats Sample Pack",
    role: "Sample Production",
    note: "Commercial sound design and sample production.",
  },
];

export const musicSummary = {
  heading: "Selected Works",
  umbrella: "Production · Guitar · Vocal Editing & Mix Assistance · Arrangement",
  intro:
    "Recording and production work for international artists and independent releases across electronic music, house, UK garage, drum & bass, hip-hop, R&B, Afrobeats and pop.",
  stats: [
    "Approximately 10 years of music production experience",
    "Contributions to more than 20 released projects",
    "International artist and producer collaborations",
  ],
};

export const performance = {
  heading: "Selected Performances & Venues",
  intro:
    "DJ performances across more than 30 cities in the UK and Europe, from stadium VIP lounges to museum, club and radio settings.",
  note: "Wembley Stadium and Tottenham Hotspur Stadium performances were VIP lounge sets, not main-stage appearances.",
  venues: [
    { name: "Wembley Stadium", location: "London", detail: "VIP Lounge DJ" },
    { name: "Tottenham Hotspur Stadium", location: "London", detail: "VIP Lounge DJ" },
    { name: "Tate Modern", location: "London" },
    { name: "Victoria & Albert Museum", location: "London" },
    { name: "Heaven", location: "London" },
    { name: "Ministry of Sound", location: "London" },
    { name: "NTS Radio", location: "London" },
    { name: "Seoul Therapy", location: "London / Paris / Madrid" },
  ],
};

export const internationalProjects = {
  heading: "International Music Projects",
  description:
    "Supporting international artists and music teams through Korean–English communication across touring, live events and recording sessions.",
  projects: [
    { title: "TXT European Tour", role: "Korean–English Interpreter" },
    { title: "ATEEZ London Concert", role: "Korean–English Interpreter" },
    { title: "AOMG European Tour", role: "Korean–English Interpreter" },
    { title: "Sion European Tour", role: "Korean–English Interpreter" },
    { title: "Yugyeom London", role: "Korean–English Interpreter" },
    { title: "LUNA London", role: "Korean–English Interpreter" },
    { title: "JAURIM — Abbey Road Studios", role: "Recording Session Interpreter" },
  ],
  positioning: [
    "International music industry experience",
    "Cross-cultural communication",
    "Professional collaboration",
    "Work in live music and recording environments",
  ],
};

export const creativeProjects = {
  heading: "Creative Projects & Business",
  vibelab: {
    title: "VibeLab Music",
    roles: "Founder · Music Educator · Content & Marketing",
    description:
      "A music education and creative business developed by Yangrae, spanning brand development, curriculum design, digital content and one-to-one mentoring.",
    skills: [
      "Music education brand development",
      "Curriculum design",
      "Digital content production",
      "Music and DJ education",
      "Digital marketing and social media strategy",
      "Audience development",
      "One-to-one mentoring and lessons",
    ],
    // Summed from the view counts shown on 30 Instagram reels (Nov 2026).
    stats: [
      { value: "2.1M+", label: "views across Instagram reels" },
      { value: "603K", label: "views on the most-watched reel" },
      { value: "10K", label: "Instagram followers at peak" },
    ],
  },
  events: {
    title: "UK K-pop Nightlife Events",
    roles: "Event Planning & Coordination Support · DJ",
    description:
      "Supported the planning, coordination and delivery of K-pop nightlife events across multiple UK cities, while also performing as a DJ.",
  },
  saba: {
    title: "SABA — Social Media & Marketing",
    roles: "Social Media Management · Marketing",
    period: "Aug 2024 – Jan 2025",
    description:
      "Managed social media and led content creation from scripting and filming to editing and publishing. Coordinated an influencer event with more than 30 London-based micro and foodie influencers, and developed a loyalty programme with QR sign-up and email marketing to increase repeat visits.",
    stats: [
      { value: "800K+", label: "organic impressions from social content" },
      { value: "30+", label: "influencer content posts" },
      { value: "250+", label: "customer emails collected" },
    ],
  },
  sound: {
    title: "Novation Launchpad — Sample Production",
    roles: "Sound Design · Sample Production",
    description:
      "Contributed to Amapiano and Afrobeats sample pack production associated with Novation Launchpad.",
    skills: [
      "Sound design",
      "Audio editing",
      "Synthesizer programming",
      "Music arrangement",
      "Vocal editing and tuning",
    ],
    tools: ["Ableton Live", "Pro Tools", "Serum"],
  },
};

export const education = {
  heading: "Education & Workshops",
  teaching: [
    { org: "VibeLab", role: "Founder / Music Production Educator" },
    { org: "Mixroom", role: "DJ Instructor" },
    { org: "JAM Practical Music Academy", role: "MIDI / Music Production Instructor" },
    { org: "Lion Music", role: "MIDI / Music Production Instructor" },
    { org: "ACE Studio — IMSTA FESTA Seoul 2026", role: "Demonstration Instructor" },
  ],
  additional: [
    "Private music production lessons",
    "Private DJ lessons",
    "Music production mentoring",
    "Online masterclasses",
    "Curriculum development",
    "Educational content creation",
  ],
  aceStudio:
    "Invited to demonstrate ACE Studio at IMSTA FESTA Seoul 2026, presented as a professional teaching and music technology demonstration.",
};

export const about = {
  heading: "About",
  bio: [
    "Yangrae Cho is a South Korean music producer, DJ, and creative professional with experience spanning music production, international artist collaborations, live performance, and creative projects.",
    "Having developed much of his career in London and across Europe, his work has included recording contributions for international artists, DJ performances across more than 30 cities, and Korean–English interpreting for international music tours and recording sessions.",
    "Alongside his work in the music industry, Yangrae has developed educational programmes and creative projects, combining practical music expertise with an understanding of content, culture, and communication.",
    "He is currently based in Seoul.",
  ],
  expertise: [
    {
      title: "Music Production & Recording",
      items: "Production, arrangement, guitar, recording support, vocal editing.",
    },
    {
      title: "DJ & Live Performance",
      items: "DJ performance, music selection, international events, live entertainment.",
    },
    {
      title: "International Music Projects",
      items: "Korean–English interpreting, cross-cultural communication, artist collaboration.",
    },
    {
      title: "Creative Business & Education",
      items: "Music education, content strategy, curriculum development, digital marketing, creative projects.",
    },
  ],
  education: [
    { school: "Howon University", detail: "Practical Music — Bass Guitar Major" },
    { school: "Ravensbourne University London", detail: "BA (Hons) Music Production" },
    { school: "University of Surrey", detail: "Creative Music Technology — Partial Studies" },
    { school: "Google", detail: "Digital Marketing & E-commerce Professional Certificate" },
  ],
  military: {
    detail: "Korean Auxiliary Police Band — Bass Guitar",
    note: "Not service in the regular Republic of Korea Army band.",
  },
};

export const collaborations = [
  {
    label: "Credits & projects",
    names: ["Blaq Jerzee", "Joeboy", "Jaz Karis", "KYLE", "Tinashe", "Mantra of the Cosmos", "Noel Gallagher", "Zak Starkey"],
  },
  {
    label: "Music industry & touring",
    names: ["TXT", "ATEEZ", "AOMG", "Yugyeom", "LUNA", "JAURIM"],
  },
  {
    label: "Venues & platforms",
    names: [
      "Tate Modern",
      "Victoria & Albert Museum",
      "Ministry of Sound",
      "NTS Radio",
      "Wembley Stadium",
      "Tottenham Hotspur Stadium",
    ],
  },
  {
    label: "Music technology & education",
    names: ["Novation", "ACE Studio", "IMSTA FESTA", "VibeLab"],
  },
];

export const navItems = [
  { label: "Work", id: "work" },
  { label: "Performance", id: "performance" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

// Section ids are prefixed per language so anchors stay unique on the page.
export const idPrefix: string = "";

// Interface labels. Every key here needs a Korean counterpart in ko.ts.
export const ui = {
  switchLabel: "Switch to Korean",
  skip: "Skip to content",
  labels: {
    music: "Music",
    performance: "Performance",
    international: "International",
    projects: "Projects",
    education: "Education",
    about: "About",
    contact: "Contact",
  },
  exploreWork: "Explore Work",
  getInTouch: "Get in Touch",
  heroPhoto: "Hero photograph",
  artwork: "artwork",
  listen: "Listen",
  additionalCredits: "Additional credits",
  toBeConfirmed: "(to be confirmed)",
  livePhoto: "Live performance photograph",
  vibelabVisual: "VibeLab — visual",
  vibelabKicker: "Independent education business",
  visitVibelab: "VibeLab on Instagram",
  heroAlt: "Portrait of Yangrae Cho",
  liveAlt: "Yangrae Cho performing a DJ set",
  vibelabLabel: "VibeLab",
  vibelabLinkPending: "VibeLab link — to be added.",
  eventsKicker: "Event coordination",
  marketingKicker: "Marketing",
  soundKicker: "Sound design",
  tools: "Tools",
  novationArtwork: "Ableton Live session — arrangement view",
  additionalExperience: "Additional experience",
  collaborationsKicker: "Selected collaborations",
  collaborationsNote:
    "These names cover different kinds of work: recording credits, interpreting assignments, DJ venues and education. They are not a list of direct clients.",
  downloadCv: "Download CV",
  cvPending: "CV — to be added.",
  expertise: "Expertise",
  educationKicker: "Education",
  military: "Military service",
  contactHeading: "Get in touch",
  contactLead: "For production, collaboration, bookings, opportunities and mentoring.",
  enquiries: [
    "Music Production & Recording",
    "Creative Collaboration",
    "DJ Bookings",
    "Professional Opportunities",
    "Education & Mentoring",
  ],
  email: "Email",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  toBeAdded: "to be added",
  footerTag: "Music Producer · DJ · Creative Professional",
};
