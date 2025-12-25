export type TrendingTopic = {
  title: string;
  angle: string;
  viralityTrigger: string;
};

export type ScriptSegment = {
  label: "Hook" | "Curiosity" | "Emotion" | "Ending" | "Support";
  text: string;
  duration: number;
};

export type VoiceSegment = {
  timestamp: string;
  text: string;
};

export type VisualSuggestion = {
  line: string;
  visualIdea: string;
};

export type EditingBeat = {
  timestamp: string;
  actions: string;
};

export type SubtitleWord = {
  start: string;
  end: string;
  text: string;
};

export type ViralPlan = {
  category: string;
  trendingTopics: TrendingTopic[];
  script: {
    totalDuration: number;
    segments: ScriptSegment[];
  };
  voiceNarration: {
    recommendedVoice: string;
    pacing: string;
    guidance: string[];
    segments: VoiceSegment[];
  };
  visualPlan: VisualSuggestion[];
  editingPlan: EditingBeat[];
  subtitles: SubtitleWord[];
  thumbnailPrompt: string;
  viralTitles: string[];
  captions: string[];
  hashtags: string[];
  keywords: string[];
  optimalPostTime: string;
  autoReplies: string[];
};

const SECONDS_RANGE: [number, number] = [12, 25];

const CATEGORY_PRESETS: Record<
  string,
  {
    vibes: string[];
    trendingHooks: string[];
    emotionalDrivers: string[];
    closingMoments: string[];
    postingWindows: string[];
    keywordSeeds: string[];
  }
> = {
  fitness: {
    vibes: ["high-intensity", "disciplined", "transformational", "no excuses"],
    trendingHooks: [
      "Everyone's trying this {year}'s trend",
      "The 10-minute trick athletes swear by",
      "What the top 1% of trainers whisper about",
      "The habit that's exploding on TikTok this week",
    ],
    emotionalDrivers: [
      "You're closer than you think.",
      "Future you is begging you not to swipe away.",
      "Remember why you started.",
      "Prove to yourself you're not average.",
    ],
    closingMoments: [
      "Your glow-up starts in the next 60 seconds.",
      "Screenshot this and let's build momentum today.",
      "DM this to your accountability partner right now.",
      "Save this before you forget and stay stuck.",
    ],
    postingWindows: [
      "Tuesday 6:45 PM — ride the post-workout adrenaline wave.",
      "Thursday 5:35 AM — catch the early grinders before the gym.",
      "Sunday 4:20 PM — prime time for planning the new week.",
    ],
    keywordSeeds: [
      "metabolic reset",
      "lean muscle hack",
      "micro workout",
      "habit stacking",
      "fitness challenge 2024",
      "gym anxiety",
      "body recomposition",
      "training split",
      "progressive overload",
    ],
  },
  finance: {
    vibes: ["wealth hacking", "smart money", "risk-aware", "data-backed"],
    trendingHooks: [
      "This wealth hack exploded 4.2M views overnight",
      "The quiet money move banks hope you never learn",
      "3 steps to flip recession panic into opportunity",
      "Why the 2024 money trend might double your savings rate",
    ],
    emotionalDrivers: [
      "Your future self is begging you to pause here.",
      "Imagine zero money anxiety when bills hit.",
      "You deserve to break the 'broke' loop.",
      "Financial freedom isn't luck — it's moves like this.",
    ],
    closingMoments: [
      "Share this with that friend who 'never has extra cash.'",
      "Comment 'wealthwave' if you want the checklist.",
      "Save this and set a reminder for tomorrow morning.",
      "Tag someone who's ready to play offense with money.",
    ],
    postingWindows: [
      "Monday 7:50 AM — ride the commute ambition surge.",
      "Wednesday 12:40 PM — lunchtime scroll with money mindset on.",
      "Saturday 10:15 AM — weekend planning mode activated.",
    ],
    keywordSeeds: [
      "smart investing",
      "wealth mindset",
      "compound interest",
      "side income",
      "quiet luxury",
      "recession proof",
      "passive income 2024",
      "financial freedom",
      "money habits",
    ],
  },
  travel: {
    vibes: ["wanderlust", "hidden gem", "cinematic", "bucket list"],
    trendingHooks: [
      "This hidden gem is blowing up on travel TikTok",
      "I found the spot everyone will rush to this summer",
      "You won't believe this flight hack is still legal",
      "Bookmark this before the crowds find out",
    ],
    emotionalDrivers: [
      "You deserve a story worth telling.",
      "Imagine the version of you who actually books the trip.",
      "This is your sign to stop scrolling and start packing.",
      "Same routine next weekend, or this memory forever?",
    ],
    closingMoments: [
      "Send this to your travel buddy and lock the date.",
      "Save this reel so you don't forget the name.",
      "Comment 'passport' if you want my full location guide.",
      "Share this with the friend who's 'so down' but never plans.",
    ],
    postingWindows: [
      "Thursday 8:05 PM — weekend getaway dreamers scrolling.",
      "Friday 11:30 AM — pre-lunch office escape plotting.",
      "Sunday 9:45 AM — brunch planners with travel brain.",
    ],
    keywordSeeds: [
      "hidden waterfall",
      "digital nomad",
      "budget luxury",
      "travel hack 2024",
      "carry-on only",
      "slow travel",
      "sunset spot",
      "local food tour",
      "dream itinerary",
    ],
  },
  beauty: {
    vibes: ["glow-up", "effortless glam", "derm-approved", "clean beauty"],
    trendingHooks: [
      "Derms are obsessed with this 15-second glow routine",
      "The underrated product your skin will thank you for",
      "Everyone's recreating this flawless base hack",
      "I tested the viral glow formula so you don't have to",
    ],
    emotionalDrivers: [
      "Your mirror selfie is about to hit different.",
      "Glow through what you're going through.",
      "Imagine walking in with that 'I woke up like this' confidence.",
      "You're one routine away from your favorite skin yet.",
    ],
    closingMoments: [
      "Drop a 💖 if you're saving this routine.",
      "Tag your glow squad so you all level up together.",
      "Comment 'recipe' for the product list.",
      "Save this before the algorithm hides it.",
    ],
    postingWindows: [
      "Monday 9:05 PM — self-care night scrollers.",
      "Wednesday 7:20 AM — morning glam rush.",
      "Saturday 2:45 PM — mid-day beauty binge.",
    ],
    keywordSeeds: [
      "glass skin",
      "hyperglow",
      "skin cycling",
      "soft glam",
      "viral blush",
      "lip combo 2024",
      "clean girl aesthetic",
      "derm hack",
      "hydration barrier",
    ],
  },
  mindset: {
    vibes: ["breakthrough", "high-performance", "self-belief", "limitless"],
    trendingHooks: [
      "Stop scrolling if you're sick of self-sabotage",
      "This 20-second reset exploded across creator TikTok",
      "The mindset switch the top 1% guard with their life",
      "Rewrite your story in the next 24 hours with this",
    ],
    emotionalDrivers: [
      "You weren't built for average.",
      "You're allowed to outgrow the version they're comfortable with.",
      "Imagine the version of you who actually follows through.",
      "Your future self is watching — don't lose them.",
    ],
    closingMoments: [
      "Comment 'unlock' if you're done playing small.",
      "Send this to someone who needs the wake-up call.",
      "Save this audio and loop it until you feel unstoppable.",
      "Tag the future you you're stepping into.",
    ],
    postingWindows: [
      "Monday 6:05 AM — pre-dawn grinders doing mindset work.",
      "Wednesday 9:50 PM — late-night overthinkers scrolling.",
      "Sunday 8:30 PM — weekly reset energy.",
    ],
    keywordSeeds: [
      "mental resilience",
      "high performance",
      "dopamine detox",
      "visualization hack",
      "habit stack",
      "growth mindset",
      "self trust",
      "identity shift",
      "burnout recovery",
    ],
  },
};

const FALLBACK_PRESET = {
  vibes: ["viral", "high-energy", "storytelling", "magnetic"],
  trendingHooks: [
    "Everyone's losing it over this {category} moment",
    "The {category} hack blowing up feeds today",
    "POV: you catch the next {category} wave before it peaks",
    "This 20-second {category} blueprint is everywhere right now",
  ],
  emotionalDrivers: [
    "You deserve a life that feels like the highlight reel.",
    "This is your sign to move from dreaming to doing.",
    "Imagine being the first in your circle to nail this.",
    "Future you is screaming: pay attention to this.",
  ],
  closingMoments: [
    "Share this before the trend explodes.",
    "Drop a 🚀 if you're running with this today.",
    "Save this playbook before the algorithm buries it.",
    "Tag someone who's built for the spotlight.",
  ],
  postingWindows: [
    "Tuesday 7:05 PM — scroll velocity spikes.",
    "Friday 12:25 PM — midday viral wave kickoff.",
    "Sunday 6:10 PM — prime time for binge scrolling.",
  ],
  keywordSeeds: [
    "viral trend",
    "2024 strategy",
    "content blueprint",
    "growth hack",
    "algorithm love",
    "explore page",
    "short-form fire",
    "viral hook",
    "trend stacking",
  ],
};

const UNIVERSAL_VISUALS = [
  "explosive caption cards with kinetic typography",
  "dynamic split-screen showing before vs. after",
  "fast-paced b-roll with parallax zoom",
  "dramatic close-ups with subtle motion blur",
  "overlay of trending comments popping in",
  "cinematic slow-motion reveal shot",
];

const UNIVERSAL_AUTO_REPLIES = [
  "Yesss 🙌 wait 'til you try it and come back with your win.",
  "Tag me when you post your version — I'm hyped to boost it.",
  "Bookmark this thread — I'm dropping the bonus resource soon 👀",
  "You're early! Drop ✨ if you want me to DM the full breakdown.",
];

const formatSeconds = (seconds: number) => `${seconds.toFixed(2)}s`;

const clampDuration = (duration: number) => {
  const [min, max] = SECONDS_RANGE;
  return Math.min(Math.max(duration, min), max);
};

const randomChoice = <T,>(arr: T[], seed = Math.random()): T =>
  arr[Math.floor(seed * arr.length) % arr.length];

const shuffle = <T,>(arr: T[], seed = Math.random()) => {
  const clone = [...arr];
  let rollingSeed = seed;
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rollingSeed * (i + 1)) % (i + 1);
    [clone[i], clone[j]] = [clone[j], clone[i]];
    rollingSeed = ((rollingSeed * 9301 + 49297) % 233280) / 233280;
  }
  return clone;
};

const buildTrendingTopics = (category: string, vibes: string[]): TrendingTopic[] => {
  const now = new Date();
  const currentWeek = `${now.toLocaleString("default", {
    month: "short",
  })} wk ${Math.ceil(now.getDate() / 7)}`;

  const baseTopics = [
    {
      title: `${category} ${currentWeek} breakout trend`,
      angle: `Framed with a ${randomChoice(vibes)} vibe, highlight the overnight spike that's everywhere on Reels.`,
    },
    {
      title: `Creator playbook: ${category} in ${new Date().getFullYear()}`,
      angle: `Position it as the move top creators are stacking right now to dominate explore.`,
    },
    {
      title: `Underground ${category} hack Twitter is whispering about`,
      angle: `Bring the 'insider leak' energy and POV storytelling to build FOMO.`,
    },
    {
      title: `Stop-scrolling ${category} transformation`,
      angle: `Show a rapid before/after to tap into transformation culture.`,
    },
  ];

  const viralityDrivers = [
    "Hook with an interrupting question in the first 0.3 seconds.",
    "Layer viral sound #trendwave under the narration for algorithm lift.",
    "Overlay proof screenshots to ground the promise in credibility.",
    "End with a hard CTA to save/share while dopamine is highest.",
    "Use 0.8x speed ramp then punch in for drama at second 8.",
    "Flash 'Wait for the twist' caption before the payoff moment.",
  ];

  return shuffle(baseTopics)
    .slice(0, 3)
    .map((topic, index) => ({
      title: topic.title,
      angle: topic.angle,
      viralityTrigger: viralityDrivers[index % viralityDrivers.length],
    }));
};

const composeScript = (
  category: string,
  hookTemplate: string,
  emotionalDriver: string,
  closingMoment: string,
  trendingTopic: TrendingTopic,
): { totalDuration: number; segments: ScriptSegment[] } => {
  const year = new Date().getFullYear();
  const segments: ScriptSegment[] = [
    {
      label: "Hook",
      text: hookTemplate
        .replace("{category}", category.toLowerCase())
        .replace("{year}", year.toString()),
      duration: 2.2,
    },
    {
      label: "Curiosity",
      text: `Here’s the ${category.toLowerCase()} blueprint creators are looping for viral retention: ${trendingTopic.title.toLowerCase()}.`,
      duration: 4.6,
    },
    {
      label: "Emotion",
      text: emotionalDriver,
      duration: 4.8,
    },
    {
      label: "Support",
      text: `Break it down into three beats: teaser proof, unexpected twist, and the micro-action viewers can execute in under 30 seconds.`,
      duration: 4.9,
    },
    {
      label: "Ending",
      text: closingMoment,
      duration: 3.4,
    },
  ];

  const totalDuration = clampDuration(
    segments.reduce((sum, segment) => sum + segment.duration, 0),
  );

  const adjustFactor = totalDuration / segments.reduce((sum, s) => sum + s.duration, 0);

  const normalizedSegments = segments.map((segment) => ({
    ...segment,
    duration: parseFloat((segment.duration * adjustFactor).toFixed(2)),
  }));

  const normalizedTotal = parseFloat(
    normalizedSegments.reduce((sum, s) => sum + s.duration, 0).toFixed(2),
  );

  return { totalDuration: normalizedTotal, segments: normalizedSegments };
};

const buildVoiceSegments = (scriptSegments: ScriptSegment[]) => {
  let cursor = 0;
  return scriptSegments.map((segment) => {
    const start = cursor;
    cursor += segment.duration;
    return {
      timestamp: `${formatSeconds(start)} - ${formatSeconds(cursor)}`,
      text: segment.text,
    };
  });
};

const buildVisualPlan = (
  scriptSegments: ScriptSegment[],
  category: string,
): VisualSuggestion[] => {
  return scriptSegments.map((segment, index) => ({
    line: `${segment.label}: ${segment.text}`,
    visualIdea:
      index === 0
        ? `Cold open jump cut with bold text overlay shouting the hook. Layer ${category.toLowerCase()} imagery with kinetic motion.`
        : `${UNIVERSAL_VISUALS[index % UNIVERSAL_VISUALS.length]} tailored to ${category.toLowerCase()} mood.`,
  }));
};

const buildEditingPlan = (scriptSegments: ScriptSegment[]): EditingBeat[] => {
  let current = 0;
  const beats: EditingBeat[] = [];

  scriptSegments.forEach((segment, index) => {
    const start = current;
    current += segment.duration;
    const anchor = formatSeconds(start);
    const anchorEnd = formatSeconds(current);
    const actions: string[] = [
      `Beat ${index + 1}: ${segment.label} → ${segment.text}`,
      index === 0
        ? "Start with 120% scale punch-in, hard cut on beat drop, captions in ultra-bold condensed font."
        : index === scriptSegments.length - 1
        ? "Final 0.5s micro-zoom to CTA card, freeze-frame for save/share prompt."
        : `Use whip-pan transition + on-beat bass hit at ${anchorEnd}.`,
    ];
    actions.push("Layer dynamic captions with emoji reinforcements and brand color underline.");
    actions.push(
      "Color grade: Slight teal/orange split-tone, add subtle grain to feel cinematic.",
    );
    beats.push({
      timestamp: `${anchor} → ${anchorEnd}`,
      actions: actions.join(" "),
    });
  });

  return beats;
};

const buildSubtitles = (scriptSegments: ScriptSegment[], totalDuration: number) => {
  const words = scriptSegments
    .map((segment) => segment.text.split(/\s+/))
    .flat()
    .filter((w) => w.length);

  const perWord = totalDuration / words.length;
  let pointer = 0;

  return words.map<SubtitleWord>((word) => {
    const start = pointer;
    const end = pointer + perWord;
    pointer = end;
    return {
      start: formatSeconds(start),
      end: formatSeconds(end),
      text: word.replace(/[“”"]/g, "").trim(),
    };
  });
};

const buildHashtags = (category: string, seeds: string[]) => {
  const distinct = new Set<string>();
  const base = [
    `#${category.replace(/\s+/g, "")}`,
    `#${category.replace(/\s+/g, "")}Tips`,
    "#ViralShorts",
    "#ReelsStrategy",
    "#CreatorPlaybook",
    "#ForYou",
    "#AlgorithmHack",
    "#ContentExplosion",
    "#TrendAlert",
    "#HookToCTA",
  ];

  base.concat(seeds.map((seed) => `#${seed.replace(/\s+/g, "")}`)).forEach((tag) => {
    if (distinct.size < 35) {
      distinct.add(tag);
    }
  });

  while (distinct.size < 28) {
    distinct.add(`#${category.replace(/\s+/g, "")}${distinct.size}`);
  }

  return Array.from(distinct).slice(0, 33);
};

const buildCaptions = (category: string, trendingTopic: TrendingTopic) => [
  `POV: You're about to unleash the ${category.toLowerCase()} move everyone's saving. Watch to the end for the twist.`,
  `Still doing ${category.toLowerCase()} the old way? This ${trendingTopic.title.toLowerCase()} play is the cheat code.`,
  `Not gatekeeping this ${category.toLowerCase()} power move. Drop a 🚀 if you're running it within 24 hours.`,
];

const buildTitles = (category: string, trendingTopic: TrendingTopic) => [
  `${category} Trend Everyone's Copying Right Now`,
  `Do This Before ${category} Blows Up`,
  `${trendingTopic.title}: 20s Blueprint`,
];

export const generateViralPlan = (rawCategory: string): ViralPlan => {
  const trimmed = rawCategory.trim();
  const category = trimmed.length ? trimmed : "Viral Content";
  const preset =
    CATEGORY_PRESETS[category.toLowerCase() as keyof typeof CATEGORY_PRESETS] ??
    FALLBACK_PRESET;
  const trendingTopics = buildTrendingTopics(category, preset.vibes);
  const selectedTopic = trendingTopics[0];

  const script = composeScript(
    category,
    randomChoice(preset.trendingHooks),
    randomChoice(preset.emotionalDrivers),
    randomChoice(preset.closingMoments),
    selectedTopic,
  );

  const voiceSegments = buildVoiceSegments(script.segments);

  const voiceNarration = {
    recommendedVoice: "Female-alto with energetic warmth (think 'motivational storyteller').",
    pacing: "Start at 1.05x speed for the hook, settle into 1x for the story, end with 1.1x urgency.",
    guidance: [
      "Smile while recording — it adds natural sparkle to the tone.",
      "Hit micro-pauses (0.25s) before the twist and CTA to amplify impact.",
      "Double-take the ending line with a softer reverb tail for retention.",
    ],
    segments: voiceSegments,
  };

  const visualPlan = buildVisualPlan(script.segments, category);
  const editingPlan = buildEditingPlan(script.segments);
  const subtitles = buildSubtitles(script.segments, script.totalDuration);
  const thumbnailPrompt = `Ultra bold thumbnail: ${category.toUpperCase()} BREAKTHROUGH • creator pointing at explosive stat • neon gradient backdrop • power word overlay • cinematic rim light • hint of motion blur for speed.`;
  const viralTitles = buildTitles(category, selectedTopic);
  const captions = buildCaptions(category, selectedTopic);
  const hashtags = buildHashtags(category, preset.keywordSeeds);
  const keywords = shuffle(preset.keywordSeeds).slice(0, 10);
  const optimalPostTime = randomChoice(preset.postingWindows);
  const autoReplies = UNIVERSAL_AUTO_REPLIES.slice(0, 4);

  return {
    category,
    trendingTopics,
    script,
    voiceNarration,
    visualPlan,
    editingPlan,
    subtitles,
    thumbnailPrompt,
    viralTitles,
    captions,
    hashtags,
    keywords,
    optimalPostTime,
    autoReplies,
  };
};
