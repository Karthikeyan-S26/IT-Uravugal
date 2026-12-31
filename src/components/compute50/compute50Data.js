

export const COMPUTE50_INTRO = {
  eyebrow: "IT Uravugal · Department of Information Technology",
  theme: "From Legacy to Limitless",
  description:
    "Distinguished lectures, hands-on workshops and a national-level hackathon bringing together the students, faculty and industry partners of the Department of Information Technology at Kongunadu College of Engineering and Technology.",
  link: "https://csea.psgtech.ac.in/compute50",
  // Optional headline numbers shown under the intro. Edit or remove.
  stats: [
    { value: "2007", label: "Department established" },
    { value: "03", label: "Distinguished lectures" },
    { value: "01", label: "National hackathon" },
  ],
};

// `id` links each event to its photos (see `event` on each photo).
export const COMPUTE50_EVENTS = [
  {
    id: "lecture-1",
    type: "Lecture",
    title: "AI at the Edge for Video & Audio with Renesas RA8P1",
    speaker: "Dr. D Sivaraj",
    designation: "ECE, Kongunadu College of Engineering and Technology · Embedded Systems & IoT",
    date: "28 September 2026",
    summary:
      "How AI is moving from the cloud onto microcontrollers, with the RA8P1's on-chip AI accelerator running real-time video and audio at the edge.",
  },
  {
    id: "lecture-2",
    type: "Lecture",
    title: "Data Governance and the Need for It",
    speaker: "Shri. Sridhar Cidambi",
    designation: "Transformation & Program Leader · Microsoft, Nike, RSM Consulting",
    date: "1 October 2026 · 10:30 AM",
    venue: "D Block Conference Hall",
    summary:
      "Why data is the foundation of digital transformation, and how ownership, quality and accountability keep AI decisions trustworthy.",
  },
  {
    id: "lecture-3",
    type: "Lecture",
    title: "Build a Live AI Voice Agent: Hands-on Workshop",
    speaker: "Mr. Hari Krishnan",
    designation: "HireGlint AI",
    date: "5 October 2026",
    summary:
      "A 90-minute lab session where third-year students built and tested their own real-time AI voice agents.",
  },
  {
    id: "hackathon",
    type: "Hackathon",
    title: "IT Uravugal National Hackathon",
    speaker: "Online preliminary · Offline finale",
    designation: "Chief guest: Dr. Srinivasan Aruchamy",
    date: "4–5 December 2026",
    venue: "Kongunadu College of Engineering and Technology",
    summary:
      "Shortlisted teams from across the country built for two days, from the Day 1 inauguration to pitching their solutions to the judges on Day 2.",
    featured: true,
  },
];

// 10–15 photos. `src` is relative to /public.
// `event`: which event the photo belongs to (an id above). Photos are
//          shown one event at a time, so every photo needs an event.
// `focus`: optional crop focal point for the small thumbnails (CSS
//          object-position, "x% y%"), e.g. "50% 25%" keeps the upper part.
// `span`:  no longer used (the viewer shows every photo uncropped); safe to leave.
// The first photo of each event is shown first, so put the best one on top.
export const COMPUTE50_PHOTOS = [
  // Lecture 01 — Dr. D Sivaraj, AI at the Edge (28 Sep 2026)
  { src: "/images/compute50/lecture1/memento-presentation.webp", focus: "50% 48%", alt: "Memento presented to Dr. D Sivaraj", event: "lecture-1", span: "wide" },
  { src: "/images/compute50/lecture1/speaker-presenting.webp", focus: "60% 60%", alt: "Dr. D Sivaraj on AI at the edge", event: "lecture-1", span: "tall" },
  { src: "/images/compute50/lecture1/speaker-with-poster.webp", focus: "50% 55%", alt: "The first lecture of the Compute 50 series", event: "lecture-1" },
  { src: "/images/compute50/lecture1/welcome-address.webp", focus: "50% 40%", alt: "Welcome address", event: "lecture-1" },
  { src: "/images/compute50/lecture1/ra8p1-slide.webp", focus: "50% 45%", alt: "Introducing the Renesas RA8P1 microcontroller", event: "lecture-1" },
  { src: "/images/compute50/lecture1/lab-overview.webp", focus: "50% 55%", alt: "Students at the lecture", event: "lecture-1" },

  // Lecture 02 — Shri. Sridhar Cidambi, Data Governance (1 Oct 2026)
  { src: "/images/compute50/lecture2/data-governance-talk.webp", focus: "50% 45%", alt: "Shri. Sridhar Cidambi on why data governance matters in the AI world", event: "lecture-2", span: "wide" },
  { src: "/images/compute50/lecture2/speaker-on-stage.webp", focus: "45% 35%", alt: "Shri. Sridhar Cidambi addressing the audience", event: "lecture-2", span: "tall" },
  { src: "/images/compute50/lecture2/audience.webp", focus: "50% 55%", alt: "A packed D Block Conference Hall", event: "lecture-2" },
  { src: "/images/compute50/lecture2/student-interaction.webp", focus: "50% 35%", alt: "Students in conversation with the speaker", event: "lecture-2" },
  { src: "/images/compute50/lecture2/csea-team-photo.webp", focus: "50% 32%", alt: "Shri. Sridhar Cidambi with faculty and the IT Uravugal team", event: "lecture-2" },
  { src: "/images/compute50/lecture2/cse-department-visit.webp", focus: "50% 40%", alt: "Visit to the Department of Computer Science & Engineering", event: "lecture-2" },

  // Lecture 03 — Mr. Hari Krishnan, AI Voice Agent workshop (5 Oct 2026)
  { src: "/images/compute50/lecture3/memento-presentation.webp", focus: "28% 50%", alt: "Memento presented to Mr. Hari Krishnan", event: "lecture-3", span: "tall" },
  { src: "/images/compute50/lecture3/workshop-opening.webp", focus: "50% 50%", alt: "Mr. Hari Krishnan opens the HireGlint Talent workshop", event: "lecture-3" },
  { src: "/images/compute50/lecture3/hands-on-guidance.webp", focus: "70% 35%", alt: "Guiding students as they build their voice agents", event: "lecture-3", span: "tall" },
  { src: "/images/compute50/lecture3/voice-agents-session.webp", focus: "50% 55%", alt: "Walking through the types of voice agents", event: "lecture-3" },
  { src: "/images/compute50/lecture3/lab-overview.webp", focus: "50% 72%", alt: "A full lab for the hands-on session", event: "lecture-3" },
  { src: "/images/compute50/lecture3/students-in-the-lab.webp", focus: "55% 40%", alt: "Students engaged through the session", event: "lecture-3" },

  // Hackathon — Day 1 inauguration (4 Dec 2026), Day 2 presentations (5 Dec 2026)
  { src: "/images/compute50/hackathon/inauguration-dais.webp", focus: "50% 65%", alt: "Hackathon inauguration: dignitaries on the dais", event: "hackathon", span: "wide" },
  { src: "/images/compute50/hackathon/secretary-address.webp", focus: "35% 40%", alt: "The IT Uravugal Secretary addresses the inauguration", event: "hackathon" },
  { src: "/images/compute50/hackathon/introducing-chief-guest.webp", focus: "45% 55%", alt: "Introducing the chief guest", event: "hackathon" },
  { src: "/images/compute50/hackathon/chief-guest-address.webp", focus: "45% 35%", alt: "The chief guest delivers the inaugural address", event: "hackathon", span: "tall" },
  { src: "/images/compute50/hackathon/chief-guest-memento.webp", focus: "50% 45%", alt: "Memento presented to the chief guest", event: "hackathon" },
  { src: "/images/compute50/hackathon/memento-closeup.webp", focus: "50% 45%", alt: "The chief guest receives the Compute 50 memento", event: "hackathon" },
  { src: "/images/compute50/hackathon/vote-of-thanks.webp", focus: "60% 40%", alt: "The vote of thanks", event: "hackathon" },
  { src: "/images/compute50/hackathon/day2-presentation.webp", focus: "50% 40%", alt: "A team pitches its solution to the judges on Day 2", event: "hackathon" },
  { src: "/images/compute50/hackathon/certificate-presentation.webp", focus: "50% 45%", alt: "The winning team receives its certificate", event: "hackathon" },
  { src: "/images/compute50/hackathon/jury-group-photo.webp", focus: "50% 55%", alt: "The Day 2 jury panel with faculty", event: "hackathon" },
];