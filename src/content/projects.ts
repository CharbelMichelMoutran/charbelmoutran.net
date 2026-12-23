// Every project on the site lives in this file.
// To add one: drop its images in public/images/projects/<slug>/ and add an
// entry to `projects` below. The home page grid and the /projects/<slug>
// case-study page are generated from it automatically.

export type Figure = {
  src: string;
  alt: string;
  caption?: string;
  /** "phone" renders a tall screenshot in a device frame, "panel" a narrow UI panel; default is a wide image. */
  kind?: "wide" | "phone" | "panel";
};

export type Section = {
  heading: string;
  body?: string[];
  bullets?: string[];
  /** Paragraphs shown after the bullets. */
  after?: string[];
  /** Renders bullets as a numbered list instead. */
  numbered?: boolean;
  figures?: Figure[];
};

export type Project = {
  slug: string;
  title: string;
  /** One line under the title on cards and the case-study header. */
  dek: string;
  year: string;
  date: string;
  cover: string;
  /** Optional ultra-wide cover used when the project is the featured, full-width card. */
  coverWide?: string;
  coverAlt: string;
  /** Live link, if any. */
  url?: string;
  urlLabel?: string;
  role: string;
  stack: string[];
  status: string;
  summary: string;
  stats: { value: string; label: string }[];
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "zahle-on-record",
    title: "Zahle on Record",
    dek: "A shared safety record of every building in my hometown.",
    year: "2026",
    date: "Nov 2026",
    cover: "/images/projects/zahle-on-record/cover.webp",
    coverWide: "/images/projects/zahle-on-record/cover-wide.webp",
    coverAlt:
      "The Zahle on Record engineer map with a building posted Unsafe and Claude's debrief, next to the volunteer check on a phone.",
    url: "https://zahleonrecord.org",
    urlLabel: "zahleonrecord.org",
    role: "Research, design and engineering",
    stack: ["TypeScript", "Next.js", "Postgres", "Claude API", "Leaflet", "OpenStreetMap"],
    status: "Live",
    summary:
      "In Lebanon, buildings fall on the families living inside them, and almost no one has the records to see it coming. Zahle on Record puts every building in Zahlé on one map, with a history nothing can overwrite, and gives Red Cross volunteers a post-earthquake safety check they can run on a phone, with Claude reading the damage in their photos.",
    stats: [
      { value: "4,595", label: "buildings on the map" },
      { value: "22", label: "damage checks, each explained" },
      { value: "9", label: "steps in the volunteer check" },
      { value: "7", label: "Lebanese building types" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "On 8 February 2026, a six-storey building in Bab al-Tabbaneh, Tripoli, came down on the people living in it. Thirteen died. More than 16,000 buildings across Lebanon are estimated to be at risk of collapse, and Zahlé sits in the Bekaa, the valley a magnitude 7.4 earthquake ruined in 1759.",
          "The records that would warn us sit on paper in municipal offices, or were never made. Before writing any code, we talked to engineers in Lebanon. They said the same three things: the records are missing, every inspection starts from scratch, and a shared record would help.",
        ],
        figures: [
          {
            src: "/images/projects/zahle-on-record/map.webp",
            alt: "Shaded relief map of Zahlé with every building footprint drawn in grey along the Berdawni river.",
            caption: "Zahlé, 945 m up on the Berdawni river. Building footprints from OpenStreetMap.",
          },
        ],
      },
      {
        heading: "What I built",
        body: ["One record, opened from two sides."],
        bullets: [
          "Engineer map: every building in Zahlé, coloured by its last report. Open one, read its whole history and add a professional report. Nothing is ever overwritten.",
          "Volunteer map: an ATC-20 safety check, step by step on a phone, ending in one of three postings: Inspected, Restricted use or Unsafe. The posting outlines the building on both maps until an engineer reviews it.",
          "Near me: a team picks how long is too long since a visit, and the map lists the 20 buildings nobody has checked in that time. Nearest first, but danger pulls a building forward: one last posted Unsafe counts as four times closer.",
        ],
        figures: [
          {
            src: "/images/projects/zahle-on-record/assessment.webp",
            alt: "Step 1 of 9 of the volunteer check on a phone, with fields Claude pre-filled from the map.",
            caption: "Step 1 of the volunteer check. Claude fills in what it can.",
            kind: "phone",
          },
          {
            src: "/images/projects/zahle-on-record/near-me.webp",
            alt: "The Near me list on a phone, ranking nearby buildings that need a visit.",
            caption: "Near me outlines the buildings a team should visit next.",
            kind: "phone",
          },
        ],
      },
      {
        heading: "ATC-20, rewritten for Lebanon",
        body: [
          "ATC-20 is how engineers in the United States have decided since 1989 whether people can go back inside after an earthquake. It was written for volunteers, but for American buildings, so I rewrote it for ours:",
        ],
        bullets: [
          "Scene safety first. Gas, fire, live wires or falling rock stop the check, and the app orders evacuation.",
          "The seven ways buildings in Lebanon are actually built, from traditional stone to a concrete frame on an open ground floor, and Lebanese addresses down to the cadastral plot.",
          "22 checks, each rated None, Moderate, Severe or Not seen, with one line saying what each level looks like.",
          "Photos at every step, and an actions page to shut off gas and power or call Civil Defense from the same phone.",
        ],
      },
      {
        heading: "Claude in the field",
        body: [
          "A volunteer can walk around a building and take photos. Reading structural damage in those photos takes an engineer's eye. Claude rates the damage in every photo against the 22 checks, draws a line sketch of the facade that marks each damage with its check number, says what to photograph next, and writes a short debrief for whoever comes after. A person accepts or changes every answer.",
          "Engineers can also just ask in plain words. Claude turns the question into filters, and the app shows exactly how it read it.",
        ],
        figures: [
          {
            src: "/images/projects/zahle-on-record/ask.webp",
            alt: "The Ask panel: an engineer's plain-language question turned into visible filters.",
            caption: "Ask in plain words. The app shows how Claude read the question.",
            kind: "panel",
          },
        ],
      },
      {
        heading: "Key decisions",
        bullets: [
          "Claude never sets the order. One written formula ranks every list in the app, and the site publishes it step by step.",
          "Nothing is overwritten. Every building keeps its whole history, so the next engineer starts from the last visit, not from zero.",
          "Decisions made alone go up, not down. A posting made without Claude, or against it, is reviewed before one Claude agreed with.",
          "The site says where the ranking could be unfair, for example that neighbourhoods with fewer visits show up less, so nobody has to guess.",
        ],
      },
      {
        heading: "Why Zahlé",
        body: [
          "It's where I was born and raised, in Rassieh. I know its streets, its stone houses and the people who would have to use this. I've worked with the Zahle municipality and the Red Cross Zahle Center, where I volunteered as an EMT, so this can reach the people who'd use it.",
        ],
      },
    ],
  },
  {
    slug: "1302",
    title: "1302",
    dek: "Every roadside billboard from a phone video, checked against Lebanese law.",
    year: "2026",
    date: "Dec 2026",
    cover: "/images/projects/1302/cover.webp",
    coverAlt:
      "A road in the Bekaa with yellow detector boxes around a poster on a lamppost and a billboard on a bridge.",
    url: "https://lebanon-roadside-displays.vercel.app",
    urlLabel: "lebanon-roadside-displays.vercel.app",
    role: "ML pipeline, backend and web app",
    stack: ["Python", "PyTorch", "YOLO", "ByteTrack", "PostGIS", "Supabase", "Next.js", "MapLibre", "Cloud Run"],
    status: "Live",
    summary:
      "Film a drive with a phone. 1302 finds every roadside display, puts it on a map, and flags the ones that may break Decree 1302, Lebanon's outdoor-advertising law, for a person to review. It never makes a legal finding: it shows a municipality where to look.",
    stats: [
      { value: "186", label: "displays mapped from one drive" },
      { value: "0.31 → 0.45", label: "AP50 on our Lebanese test set" },
      { value: "8", label: "detector setups benchmarked" },
      { value: "9", label: "articles checked automatically" },
    ],
    sections: [
      {
        heading: "A clear law that nobody checks",
        body: [
          "Decree 1302 of 2015 regulates all outdoor advertising in Lebanon in 19 articles. Article 4 lists fifteen places where ads are banned, from lighting poles and trees to bridges and roundabouts. It is officially in force, yet so rarely enforced that road-safety advocates call it “the suspended decree”. Posters go up on poles, boards lean over roads, and in storms some fall: onto a bus in Dora in 2020, onto a car on the Rmeileh highway in 2023.",
          "No town has a list of the boards on its streets. Walking every road with a clipboard doesn't scale, and satellite photos can't see a poster on a pole. So we started where a mayor pointed us: the boards along the roads, seen from a car.",
        ],
        figures: [
          {
            src: "/images/projects/1302/lamppost-close.webp",
            alt: "A furniture advertisement fixed to a lamppost, boxed in yellow by the detector.",
            caption: "A furniture ad on a lamppost: the case Article 4-4 was written for.",
          },
        ],
      },
      {
        heading: "How it works",
        body: ["The AI describes. Code decides. A person reviews."],
        numbered: true,
        bullets: [
          "Film: anyone mounts a phone on the windshield and records a drive from the website, which logs GPS once a second and uploads in resumable chunks.",
          "Detect: a YOLO detector finds every fixed display in each frame: billboards, posters on poles, banners and signs.",
          "Track: ByteTrack links the dozens of frames each board appears in, so one board counts once.",
          "Place: each board gets the car's GPS position at the frame where it looks largest. Hungarian matching in PostGIS lines a later drive up with earlier ones instead of duplicating boards.",
          "Describe: a vision-language model looks at the best photo of each board and answers fixed questions: what it is, what it's mounted on, what it shows and what condition it's in.",
          "Check: plain Python rules, one tested rule per article, turn those answers into flags. A flag means “possible violation, needs review”.",
        ],
        figures: [
          {
            src: "/images/projects/1302/hero-raw.webp",
            alt: "Raw dashcam frame of a Bekaa road with a poster on a pole and a billboard on a bridge.",
            caption: "Raw frame from a test drive in the Bekaa.",
          },
          {
            src: "/images/projects/1302/cover.webp",
            alt: "The same frame with the detector's yellow boxes around each display.",
            caption: "What the model sees.",
          },
        ],
      },
      {
        heading: "Making the detector see Lebanese roads",
        body: [
          "Off-the-shelf detectors learn from European and American streets, not from posters zip-tied to Lebanese lampposts. I hand-labeled a Lebanese test set and benchmarked 8 detector setups on it. The best, trained on Mapillary Vistas plus our own labeled frames, raised AP50 from 0.31 zero-shot to 0.45.",
          "It still boxes some shop signs and misses some distant boards, which is exactly why every result goes to a person.",
        ],
        figures: [
          {
            src: "/images/projects/1302/pole-median.webp",
            alt: "A poster on a pole in a road median, boxed by the detector.",
            caption: "Poster on a pole in the median: possible violation of Art. 4-4.",
          },
          {
            src: "/images/projects/1302/bridge.webp",
            alt: "Advertising boards mounted on a pedestrian bridge over a highway.",
            caption: "Boards on a pedestrian bridge: possible violation of Art. 4-5, needs review.",
          },
        ],
      },
      {
        heading: "Key decisions",
        bullets: [
          "Flags, never verdicts. Every flag is a candidate for human review, with the photo, the article and the model's reason attached.",
          "The model describes; rules decide. Keeping the legal logic in small tested Python rules means every flag can be traced to one article.",
          "Honest about limits. The site lists the eight checks it can't do and why: permits need municipal records, and phone GPS isn't precise enough for setback distances.",
          "One board, one record. Each board keeps its history: when it was first and last seen, and when its ad changed.",
        ],
      },
    ],
  },
  {
    slug: "ahly",
    title: "Ahly",
    dek: "A voice companion for Lebanon's elders, and an app that keeps their family close.",
    year: "2026",
    date: "Nov 2026",
    cover: "/images/projects/ahly/cover.webp",
    coverAlt:
      "Two iPhone screens from Ahly: the elder's app with three large buttons, and the family app showing an alert and a daily summary.",
    url: "https://ahly-two.vercel.app",
    urlLabel: "ahly-two.vercel.app",
    role: "Product, design and iOS engineering",
    stack: ["Swift", "SwiftUI", "Claude API", "Web demo"],
    status: "Working end to end on iPhone and web",
    summary:
      "Years of crisis sent a generation of Lebanese abroad. Their parents stayed, and many now spend most days with no one to talk to. Ahly is an iPhone companion they talk to instead of tapping through, with a family app that tells their children how they're doing and alerts them within seconds when something is wrong.",
    stats: [
      { value: "~2 s", label: "from her last word to Ahly's voice" },
      { value: "8 of 8", label: "interruptions caught in iPhone tests" },
      { value: "~10 s", label: "for “I feel dizzy” to reach family" },
      { value: "2", label: "apps live, on iPhone and the web" },
    ],
    sections: [
      {
        heading: "It started on Red Cross calls",
        body: [
          "As an EMT with the Lebanese Red Cross, what struck me most wasn't the emergencies. It was how alone so many of the people were. 79,134 people emigrated from Lebanon in 2021 alone, and by 2050 more than a quarter of the country will be 60 or older.",
          "Meanwhile the AI boom is typed, in English, on small screens, for the young. The people who could use a patient companion most can't reach it. Ahly is my attempt at the part an ambulance can't fix.",
        ],
      },
      {
        heading: "Three buttons. One voice.",
        bullets: [
          "Let's chat: she taps once and just talks. Ahly asks about her day, keeps the conversation going and lets her interrupt anytime.",
          "Can you help me?: “Text my son that I'm fine.” Ahly drafts it and asks before anything is sent.",
          "Show me: she holds up a medicine box or a letter, and Ahly reads it aloud.",
          "Ahly Family: her children get a short summary of each day, and an alert within seconds if she says she feels unwell. Notes they leave are passed on the next time she chats.",
        ],
        after: [
          "The iPhone app also reads and sends Gmail, walks people through their phone's own screens, finds places nearby, holds a daily memory chat and rings reminders even when it's closed.",
        ],
        figures: [
          {
            src: "/images/projects/ahly/chat.webp",
            alt: "Ahly's main screen while talking: a Lebanese coffee cup and three large buttons.",
            caption: "Talking. Big enough for any hands or eyes.",
            kind: "phone",
          },
          {
            src: "/images/projects/ahly/camera.webp",
            alt: "Ahly's Show me screen reading an object held up to the camera.",
            caption: "Show me: Ahly reads it aloud.",
            kind: "phone",
          },
          {
            src: "/images/projects/ahly/family.webp",
            alt: "The Ahly Family app showing an alert that Hoda felt dizzy and a weekly memory note.",
            caption: "What reaches the family.",
            kind: "phone",
          },
        ],
      },
      {
        heading: "The rules I set",
        bullets: [
          "Voice first. If she can talk, she can use it. No typing, no menus.",
          "Her yes, always. Ahly never sends, calls or spends without asking her first.",
          "Summaries, not transcripts. The family sees how she's doing, not every word she said.",
          "Wellbeing, not diagnosis. Ahly notices and tells the family. It never plays doctor.",
        ],
      },
      {
        heading: "The honest limitation",
        body: [
          "Ahly doesn't speak Lebanese yet. A companion for a teta in Zahlé should sound like her neighbour, not a newsreader, but today's speech tools aren't there: the best Levantine speech recognition makes 23.5% word errors on a 31-dataset benchmark, against 10.2% for formal Arabic, and Azure offers 2 basic Lebanese voices next to about 146 American ones. So Ahly speaks English for now.",
          "Next is a small pilot with families in Lebanon and their children abroad, built on clear consent and her control over what's shared.",
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
