import imgPower from "@/assets/img/powerlifting.webp";
import imgOly from "@/assets/img/olympic.webp";
import imgStrong from "@/assets/img/strongman.webp";
import imgCond from "@/assets/img/conditioning.webp";
import imgCombat from "@/assets/img/combat.webp";
import imgRecovery from "@/assets/img/recovery.webp";
import imgTeo from "@/assets/img/coach-teo.webp";
import imgImani from "@/assets/img/coach-imani.webp";
import imgKasper from "@/assets/img/coach-kasper.webp";
import imgRosa from "@/assets/img/coach-rosa.webp";

export type DisciplineId = "power" | "oly" | "strongman" | "conditioning" | "combat" | "recovery";

export type Discipline = {
  id: DisciplineId;
  n: string;
  name: string;
  img: string;
  line: string;
  copy: string;
  when: string;
  coach: string;
  tags: string[];
};

export const DISCIPLINES: Discipline[] = [
  {
    id: "power",
    n: "01",
    name: "Powerlifting",
    img: imgPower,
    line: "Squat. Bench. Deadlift.",
    copy: "Programmed in twelve-week blocks and tested on a real meet day twice a year. You'll learn to brace, to grind, and to love a heavy single.",
    when: "Mon · Wed · Fri — 06:00 / 18:30",
    coach: "Teo Brandt",
    tags: ["SBD", "Meet prep"],
  },
  {
    id: "oly",
    n: "02",
    name: "Olympic Lifting",
    img: imgOly,
    line: "Snatch. Clean & jerk.",
    copy: "The fastest, most technical lifts in sport — taught from the PVC pipe up, then loaded with patience. Speed, timing, and a lot of humility.",
    when: "Tue · Thu — 06:00 / 17:30 · Sat 09:00",
    coach: "Imani Okafor",
    tags: ["Snatch", "C&J"],
  },
  {
    id: "strongman",
    n: "03",
    name: "Strongman",
    img: imgStrong,
    line: "Stones. Logs. Yokes.",
    copy: "Odd objects for people who find barbells too polite. Five atlas stones from 80 to 180 kg and forty metres of turf to carry things down.",
    when: "Tue 07:15 · Wed 18:30 · Sat 10:30",
    coach: "Kasper Lindqvist",
    tags: ["Stones", "Yoke"],
  },
  {
    id: "conditioning",
    n: "04",
    name: "Conditioning",
    img: imgCond,
    line: "Sleds. Bikes. Carries.",
    copy: "Lungs like a fighter without trading away your strength. Short, savage, and over before you can start negotiating with yourself.",
    when: "Mon · Wed · Fri — 07:15 · Sat 08:00",
    coach: "Kasper Lindqvist",
    tags: ["Sled", "Engine"],
  },
  {
    id: "combat",
    n: "05",
    name: "Combat",
    img: imgCombat,
    line: "Boxing. Muay Thai.",
    copy: "Footwork first, then combinations, then rounds. Heavy bags, pads and controlled sparring under a coach who has done it for real.",
    when: "Mon · Wed 17:30 · Tue · Thu 18:30",
    coach: "Rosa Delgado",
    tags: ["Boxing", "Pads"],
  },
  {
    id: "recovery",
    n: "06",
    name: "Recovery",
    img: imgRecovery,
    line: "Ice. Heat. Mobility.",
    copy: "A 3 °C cold plunge, a 90 °C cedar sauna and a quiet mobility room. Adaptation happens after you leave the floor — we just speed it up.",
    when: "Daily — 05:00 to 23:00",
    coach: "Whole team",
    tags: ["Plunge", "Sauna"],
  },
];

export type Coach = {
  id: string;
  name: string;
  first: string;
  role: string;
  discipline: string;
  img: string;
  bio: string;
  stats: { v: string; u: string; l: string }[];
};

export const COACHES: Coach[] = [
  {
    id: "teo",
    name: "Teo Brandt",
    first: "Teo",
    role: "Founder · Head Coach",
    discipline: "Powerlifting",
    img: imgTeo,
    bio: "Opened Ferrum in a two-rack garage in 2019. Three national titles, one 330 kg deadlift, and forty-odd lifters coached to their first meet. Believes in boring programming done brutally well.",
    stats: [
      { v: "330", u: "kg", l: "Competition deadlift" },
      { v: "3×", u: "", l: "National champion" },
      { v: "17", u: "yrs", l: "Coaching" },
    ],
  },
  {
    id: "imani",
    name: "Imani Okafor",
    first: "Imani",
    role: "Head of Weightlifting",
    discipline: "Olympic lifting",
    img: imgImani,
    bio: "Former national-team weightlifter. Rebuilds snatches for a living — patiently, then all at once. Her PVC pipe has humbled more people than our heaviest bar.",
    stats: [
      { v: "92", u: "kg", l: "Best snatch" },
      { v: "115", u: "kg", l: "Best clean & jerk" },
      { v: "64", u: "kg", l: "Bodyweight class" },
    ],
  },
  {
    id: "kasper",
    name: "Kasper Lindqvist",
    first: "Kasper",
    role: "Strongman · Conditioning",
    discipline: "Strongman",
    img: imgKasper,
    bio: "Six foot five, 150 kilos, softly spoken. Runs the stone platform and the Saturday sled session that people describe in hushed tones.",
    stats: [
      { v: "210", u: "kg", l: "Atlas stone" },
      { v: "170", u: "kg", l: "Log press" },
      { v: "9", u: "t", l: "Truck pull" },
    ],
  },
  {
    id: "rosa",
    name: "Rosa Delgado",
    first: "Rosa",
    role: "Head of Combat",
    discipline: "Boxing · Muay Thai",
    img: imgRosa,
    bio: "Went 14–2 as a pro before she started coaching. Teaches boxing like a language: footwork first, then words, then whole sentences.",
    stats: [
      { v: "14–2", u: "", l: "Pro record" },
      { v: "2×", u: "", l: "Golden Gloves" },
      { v: "9", u: "yrs", l: "Coaching" },
    ],
  },
];

export type Session = {
  time: string;
  dur: number;
  title: string;
  d: DisciplineId;
  coach: string;
  level: 1 | 2 | 3 | 4 | 5;
  cap: number;
};

const s = (time: string, dur: number, title: string, d: DisciplineId, coach: string, level: Session["level"], cap: number): Session => ({
  time,
  dur,
  title,
  d,
  coach,
  level,
  cap,
});

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export const WEEK: Session[][] = [
  [
    s("06:00", 60, "Barbell Club: Squat", "power", "Teo", 4, 12),
    s("07:15", 45, "Engine Room", "conditioning", "Kasper", 5, 16),
    s("12:15", 60, "Snatch Technique", "oly", "Imani", 3, 10),
    s("17:30", 60, "Boxing Fundamentals", "combat", "Rosa", 4, 14),
    s("18:30", 90, "Heavy Day: Squat & Bench", "power", "Teo", 5, 12),
    s("20:15", 45, "Mobility & Plunge", "recovery", "Team", 1, 10),
  ],
  [
    s("06:00", 60, "Olympic Lifting", "oly", "Imani", 4, 10),
    s("07:15", 60, "Strongman Intro", "strongman", "Kasper", 3, 10),
    s("12:15", 45, "Sled Track", "conditioning", "Kasper", 5, 12),
    s("17:30", 75, "Clean & Jerk Lab", "oly", "Imani", 4, 10),
    s("18:30", 60, "Muay Thai", "combat", "Rosa", 4, 14),
    s("20:00", 45, "Sauna & Breathwork", "recovery", "Team", 1, 12),
  ],
  [
    s("06:00", 60, "Barbell Club: Bench", "power", "Teo", 3, 12),
    s("07:15", 45, "Engine Room", "conditioning", "Kasper", 5, 16),
    s("12:15", 60, "Deadlift Clinic", "power", "Teo", 4, 12),
    s("17:30", 60, "Boxing Fundamentals", "combat", "Rosa", 4, 14),
    s("18:30", 90, "Stones & Loading", "strongman", "Kasper", 5, 10),
    s("20:15", 45, "Mobility & Plunge", "recovery", "Team", 1, 10),
  ],
  [
    s("06:00", 60, "Olympic Lifting", "oly", "Imani", 4, 10),
    s("07:15", 45, "Carry Medley", "conditioning", "Kasper", 4, 12),
    s("12:15", 60, "Barbell Club: Deadlift", "power", "Teo", 4, 12),
    s("17:30", 75, "Snatch Lab", "oly", "Imani", 4, 10),
    s("18:30", 60, "Pads & Combinations", "combat", "Rosa", 5, 14),
    s("20:00", 45, "Sauna & Breathwork", "recovery", "Team", 1, 12),
  ],
  [
    s("06:00", 60, "Heavy Singles", "power", "Teo", 5, 12),
    s("07:15", 45, "Engine Room", "conditioning", "Kasper", 5, 16),
    s("12:15", 45, "Lunchtime Lifting", "oly", "Imani", 3, 10),
    s("17:30", 60, "Friday Fight Club", "combat", "Rosa", 5, 14),
    s("18:30", 90, "Coached Open Floor", "power", "Teo", 2, 20),
  ],
  [
    s("08:00", 60, "Saturday Sled Session", "conditioning", "Kasper", 5, 20),
    s("09:00", 90, "Weightlifting Club", "oly", "Imani", 4, 12),
    s("10:30", 120, "Strongman Saturday", "strongman", "Kasper", 5, 14),
    s("12:30", 90, "Mock Meet", "power", "Teo", 5, 16),
    s("14:00", 60, "Controlled Sparring", "combat", "Rosa", 5, 12),
  ],
  [
    s("09:00", 60, "Long Mobility", "recovery", "Team", 1, 14),
    s("10:30", 90, "Technique Clinic", "oly", "Imani", 2, 12),
    s("12:00", 60, "Contrast Therapy", "recovery", "Team", 1, 10),
    s("16:00", 60, "Foundations: First Barbell", "power", "Teo", 2, 12),
  ],
];

export const DISCIPLINE_LABEL: Record<DisciplineId, string> = {
  power: "Powerlifting",
  oly: "Olympic",
  strongman: "Strongman",
  conditioning: "Conditioning",
  combat: "Combat",
  recovery: "Recovery",
};

export type Tier = {
  id: string;
  name: string;
  price: number;
  blurb: string;
  featured?: boolean;
  features: [string, boolean][];
};

export const TIERS: Tier[] = [
  {
    id: "open",
    name: "Open Floor",
    price: 89,
    blurb: "For lifters who already know what they're doing and just need the iron.",
    features: [
      ["24/7 keycard access", true],
      ["Every rack, platform & stone", true],
      ["Sauna & cold plunge", true],
      ["Coached classes", false],
      ["Programming & check-ins", false],
      ["1:1 coaching", false],
    ],
  },
  {
    id: "coached",
    name: "Coached",
    price: 189,
    featured: true,
    blurb: "Classes, programming and someone watching your back on every heavy set.",
    features: [
      ["24/7 keycard access", true],
      ["Unlimited coached classes", true],
      ["Sauna & cold plunge", true],
      ["Programming in the app", true],
      ["Quarterly testing week", true],
      ["1:1 coaching", false],
    ],
  },
  {
    id: "athlete",
    name: "Athlete",
    price: 349,
    blurb: "1:1 coaching for people with a meet, a fight or a deadline on the calendar.",
    features: [
      ["Everything in Coached", true],
      ["Weekly 1:1 session", true],
      ["Custom programming", true],
      ["Video review within 24h", true],
      ["Meet-day handling", true],
      ["Nutrition consult", true],
    ],
  },
];

export type PR = { name: string; lift: string; value: string; delta: string; day: string };

export const PRS: PR[] = [
  { name: "Maya R.", lift: "Deadlift", value: "182.5", delta: "+7.5 kg", day: "Mon" },
  { name: "Dev P.", lift: "Squat", value: "210", delta: "+5 kg", day: "Mon" },
  { name: "Hana K.", lift: "Snatch", value: "71", delta: "+2 kg", day: "Tue" },
  { name: "Luis G.", lift: "Bench", value: "142.5", delta: "+2.5 kg", day: "Tue" },
  { name: "Oona B.", lift: "Clean & Jerk", value: "96", delta: "+3 kg", day: "Tue" },
  { name: "Sam W.", lift: "Atlas Stone", value: "160", delta: "+20 kg", day: "Wed" },
  { name: "Jonah M.", lift: "Deadlift", value: "250", delta: "+10 kg", day: "Wed" },
  { name: "Priya S.", lift: "Snatch", value: "58", delta: "+3 kg", day: "Wed" },
  { name: "Theo A.", lift: "Log Press", value: "120", delta: "+7.5 kg", day: "Thu" },
  { name: "Grace O.", lift: "Squat", value: "140", delta: "+5 kg", day: "Thu" },
  { name: "Mateo L.", lift: "Sled 40 m", value: "11.4s", delta: "−0.8 s", day: "Thu" },
  { name: "Ines F.", lift: "Bench", value: "82.5", delta: "+2.5 kg", day: "Fri" },
  { name: "Kwame D.", lift: "Yoke 20 m", value: "340", delta: "+20 kg", day: "Fri" },
  { name: "Ruth C.", lift: "Deadlift", value: "165", delta: "+5 kg", day: "Sat" },
  { name: "Arlo N.", lift: "Clean & Jerk", value: "130", delta: "+2 kg", day: "Sat" },
  { name: "Sofia V.", lift: "Front Squat", value: "105", delta: "+5 kg", day: "Sun" },
];

export const QUOTES = [
  {
    text: "I came in to lose weight. Eighteen months later I pulled 200 kilos and forgot to check the scale.",
    name: "Daniel K.",
    meta: "Member since 2022",
  },
  {
    text: "Imani rebuilt my snatch from the ground up. Nine weeks of PVC pipe. Worth every single second.",
    name: "Priya S.",
    meta: "Olympic lifting",
  },
  {
    text: "There are no mirrors, so you stop performing and start training. Best thing that ever happened to my squat.",
    name: "Jonah M.",
    meta: "Powerlifting",
  },
];

export const RULES = [
  "Re-rack your weights. All of them.",
  "Chalk is free. Wasting it isn't.",
  "Spot when asked. Ask when you need one.",
  "Film your lifts, not other people.",
  "Nobody drops an empty bar.",
  "Log it, or it didn't happen.",
];

export const STATS = [
  { value: 26, unit: "T", label: "Tonnes of steel", note: "Every plate calibrated to within ten grams. Yes, we checked." },
  { value: 14, unit: "", label: "Competition racks", note: "You will never queue for a squat rack here. Not even at 6 pm on a Monday." },
  { value: 40, unit: "M", label: "Sled track", note: "Forty metres of turf for sleds, prowlers, yokes and regret." },
  { value: 3, unit: "°C", label: "Cold plunge", note: "Ten steps from a 90 °C cedar sauna. Alternate as needed." },
  { value: 24, unit: "/7", label: "Keycard access", note: "Every day of the year. Christmas morning included." },
  { value: 0, unit: "", label: "Treadmills", note: "There's a perfectly good park across the street." },
];

export const KIT = [
  ["Calibrated plates", "0.5 – 50 kg"],
  ["Power, deadlift & 15 kg bars", "32 bars"],
  ["Safety squat, cambered & trap bars", "9 bars"],
  ["Atlas stones", "80 – 180 kg"],
  ["Logs, axles, yokes, farmers", "Full set"],
  ["Reverse hyper, GHD, belt squat", "6 stations"],
  ["Air bikes, rowers, ski ergs", "18 units"],
  ["Heavy bags, pads & full-size ring", "1 ring"],
];
