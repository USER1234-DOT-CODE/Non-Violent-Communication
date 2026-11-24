/**
 * Content for the Parents & teachers section.
 * Plain, warm wording. Edit the text here; the pages only render it.
 */

export type PlanStep = { at: string; title: string; body: string };

export type AppLink = { href: string; label: string; how: string };

export type LessonPlan = {
  id: string;
  title: string;
  ages: string;
  minutes: string;
  objective: string;
  materials: string[];
  steps: PlanStep[];
  appLinks: AppLink[];
  discussion: string[];
  sel: { skills: string; note: string };
};

export const LESSON_PLANS: LessonPlan[] = [
  {
    id: "feelings-faces-circle",
    title: "Feelings faces circle",
    ages: "Ages 6–8",
    minutes: "About 25 minutes",
    objective:
      "Children notice and name a few basic feelings, find where those feelings show up in the face and body, and learn that all feelings are welcome even when some are hard.",
    materials: [
      "Open floor space with a circle marked by tape, rope, or chairs",
      "Five face cards (calm, happy, sad, worried, mad) printed from the Feelings & needs page, or drawn on paper",
      "A soft ball or stuffed animal to use as a talking piece",
      "A tablet or projector showing the Kids corner faces activity",
      "Paper and markers for a class “calm-down helpers” list",
    ],
    steps: [
      {
        at: "0–3 min",
        title: "Welcome and show your face",
        body: "Sit in the circle. Ask, “Show me how your face looks right now.” Let everyone look around and laugh a little. Say, “Faces tell us a lot, even when we don’t say a word.”",
      },
      {
        at: "3–8 min",
        title: "Feelings faces game",
        body: "Say one feeling word at a time (calm, happy, sad, worried, mad). The children make that face together. After each one, ask, “Where do you feel it in your body?” Point to the tummy, hands, or shoulders when children name a place.",
      },
      {
        at: "8–13 min",
        title: "Open the faces activity",
        body: "Show /kids/faces on the screen. Children take turns pointing to the face that matches a feeling you describe. Use the read-aloud button so every child can hear the words. Keep it quick: five or six rounds is plenty.",
      },
      {
        at: "13–18 min",
        title: "Talking-piece circle",
        body: "Pass the ball around. Whoever holds it finishes the sentence, “I feel ___ when ___.” Anyone can say “pass” and still hold the ball for a moment. Thank each child by name.",
      },
      {
        at: "18–22 min",
        title: "All feelings are welcome",
        body: "Say, “We don’t have to fix a feeling. We just notice it.” Ask, “What helps you feel a little better?” Write the answers on the class list of calm-down helpers (for example: a hug, deep breaths, drawing, a quiet corner).",
      },
      {
        at: "22–25 min",
        title: "One-word check-out",
        body: "Each child says one feeling word on their way out of the circle. Read the calm-down helpers list back together so children can use it next time.",
      },
    ],
    appLinks: [
      { href: "/kids/faces", label: "Kids corner: faces", how: "Use at minute 8 to practice matching words to faces. Read aloud for every child." },
      { href: "/reference", label: "Feelings & needs", how: "Keep open on a tablet during the circle for adults to look up a feeling word a child uses." },
    ],
    discussion: [
      "What did your face do when you felt happy?",
      "Where in your body did you feel worried? Did anyone feel it in a different place?",
      "Is it okay to feel mad? What can we do with a mad feeling?",
      "Who in your life helps you feel calm?",
    ],
    sel: {
      skills: "Self-awareness and relationship skills",
      note: "Children learn to name their own feelings and where they show up in the body (self-awareness), and to read the feelings on other faces and respond kindly (relationship skills).",
    },
  },
  {
    id: "observation-vs-judgment-detectives",
    title: "Observation vs judgment detectives",
    ages: "Ages 11–14",
    minutes: "About 30 minutes",
    objective:
      "Students can tell an observation (what a camera would record) from a judgment (what we make of it), and can rewrite a judgment as a clear observation.",
    materials: [
      "Evidence cards: 10 short scenes, each with an observation and a judgment (print or write on index cards)",
      "Two labeled sides of the room or table: “Camera” and “Judgment”",
      "Sticky notes and pens, one set per pair",
      "A tablet or phone to open the Games section (sorting game)",
      "A timer visible to the room",
    ],
    steps: [
      {
        at: "0–4 min",
        title: "Silent scene",
        body: "Ask two students to act out a 10-second scene with no words (for example, one person walks in late and sits down, and the other looks up and turns away). Everyone writes two lines: what they saw, and what they think it meant.",
      },
      {
        at: "4–10 min",
        title: "The camera test",
        body: "Explain: “If a video camera could record it, it’s an observation. If it needs a guess about why, it’s a judgment.” Read three sentences aloud and have students move to the Camera or Judgment side.",
      },
      {
        at: "10–16 min",
        title: "Sort the evidence",
        body: "In pairs, sort the 10 evidence cards. For every judgment, the pair writes a sticky note with a matching observation. Example: “He’s lazy” becomes “He handed in two of five homework tasks this week.”",
      },
      {
        at: "16–22 min",
        title: "Play the sorting game",
        body: "Open /games and choose the observation versus evaluation sort. Play one round alone or in pairs. Afterward, ask, “Which one did you miss, and why?”",
      },
      {
        at: "22–27 min",
        title: "Detective report",
        body: "Each student writes a three-line report about a real but low-stakes moment (a game, a group project, a lunch-table scene). Line one: the observation. Line two: the feeling it stirred in them. Line three: the need underneath it.",
      },
      {
        at: "27–30 min",
        title: "Share and close",
        body: "Pairs read one observation aloud. Ask the room, “What need might a judgment be pointing to?” Close by saying that judgments are normal and useful clues, as long as we check them against what we actually saw.",
      },
    ],
    appLinks: [
      { href: "/games", label: "Sorting games", how: "Use at minute 16 for one round of the observation versus evaluation sort." },
      { href: "/drills", label: "Say it kindly", how: "Optional extra for fast finishers: rewrite blaming sentences into connecting ones." },
    ],
    discussion: [
      "Which judgment was hardest to turn into an observation? What made it hard?",
      "How did it feel to read a judgment about yourself?",
      "When are judgments helpful, and when do they get in the way?",
      "What might be underneath a judgment someone makes about you?",
    ],
    sel: {
      skills: "Self-awareness and relationship skills",
      note: "Students notice their own quick judgments and the feelings behind them (self-awareness), and practice describing behavior without blame so conversations stay open (relationship skills).",
    },
  },
];

export type FamilyActivity = {
  id: string;
  title: string;
  when: string;
  time: string;
  intro: string;
  steps: string[];
  tips: string[];
  parts: string[];
};

export const FAMILY_ACTIVITIES: FamilyActivity[] = [
  {
    id: "dinner-check-in",
    title: "Dinner check-in",
    when: "Once a day, at a meal everyone attends",
    time: "3–5 minutes",
    intro:
      "Each person shares one feeling and one need from their day. The goal is to know each other a little better, not to solve anything.",
    steps: [
      "Put phones away and turn off the TV. Keep it calm and short.",
      "Pick a small object to pass around, such as a spoon or a stuffed toy. Only the person holding it speaks.",
      "Start with an adult, so children hear what an honest share sounds like. Say: “Today I felt ___, and I needed ___.”",
      "Pass the object clockwise. Each person finishes the same sentence: “Today I felt ___, and I needed ___.”",
      "Listeners can reflect back once: “You felt ___ because you needed ___. Did I get that right?”",
      "Thank each person. Do not fix, judge, or give advice unless someone asks for it.",
    ],
    tips: [
      "Offer a feelings picture chart so children can point instead of finding words.",
      "Let children answer with a number from 1 to 5 for how the day went, or a drawing. Those count.",
      "Allow “pass”. Say, “Okay, I’ll ask you again tomorrow.” Then do ask again, without pressure.",
      "Avoid “why” questions, which can feel like a test. Try “What was that like?” instead.",
      "Share first, briefly and honestly, to show that small and ordinary feelings are welcome.",
      "If the mood turns heavy, name it kindly and end with something light: “What was the best bite of dinner?”",
    ],
    parts: ["Feeling", "Need"],
  },
  {
    id: "replay-and-redo",
    title: "Replay & redo",
    when: "After a conflict, once everyone has calmed down (at least 20 minutes later)",
    time: "10–15 minutes",
    intro:
      "Replay the conflict using the four parts: observation, feeling, need, and request. Then try the moment again with new words. It is a practice, not a trial.",
    steps: [
      "Check that everyone is calm. If anyone is still upset, wait and try later.",
      "Observation: each person says what happened, as a camera would record it. One sentence, no names for motives.",
      "Feeling: each person names how they felt. Adults model this first.",
      "Need: each person names what mattered to them in that moment (for example: being heard, fairness, rest, space).",
      "Request: each person states one small, doable ask for next time.",
      "Pick one request to try. Replay the moment together, using the new words. Then ask, “How did that feel?”",
    ],
    tips: [
      "Offer to play it with dolls, stuffed animals, or action figures so the conflict feels one step removed.",
      "Write it down on paper, one part per line, if talking feels too exposed.",
      "Keep it to two minutes per part. Stop before anyone shuts down.",
      "Accept “I don’t know”. Offer choices: “Was it more like sad, worried, or mad?”",
      "If a child refuses, say so and move on. Try again later, or model it with your own recent conflict.",
      "Never use a replay to show who was right. Name what each person needed.",
    ],
    parts: ["Observation", "Feeling", "Need", "Request"],
  },
];

export type LicenseTier = {
  id: string;
  name: string;
  emoji: string;
  forWho: string;
  included: string[];
};

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: "family",
    name: "Family",
    emoji: "🏡",
    forWho: "Parents and caregivers who want to practice NVC at home.",
    included: [
      "Full app for one household",
      "Family activities: dinner check-in and replay & redo",
      "Kid mode with picture-first activities",
      "Progress that stays on your device",
    ],
  },
  {
    id: "classroom",
    name: "Classroom",
    emoji: "🧑‍🏫",
    forWho: "A teacher or counselor working with one class or group.",
    included: [
      "Teacher lesson plans with timings, materials, and discussion questions",
      "Printable classroom materials",
      "Classroom mode (planned)",
      "A simple setup guide for your class",
    ],
  },
  {
    id: "school-district",
    name: "School / District",
    emoji: "🏫",
    forWho: "Schools and districts rolling out social-emotional learning across grades.",
    included: [
      "Everything in Classroom, for every class in the school or district",
      "Admin dashboard (planned)",
      "Staff training sessions",
      "Guidance for parent nights and family take-home materials",
    ],
  },
  {
    id: "organization",
    name: "Organization",
    emoji: "🏢",
    forWho: "Workplaces, counseling practices, and community groups.",
    included: [
      "Staff or team training sessions",
      "Admin dashboard (planned)",
      "Guidance on using Heartwise in team and group settings",
      "Heartwise is a learning tool, not a substitute for therapy or clinical care",
    ],
  },
];

export const PRIVACY_COMMITMENTS: string[] = [
  "Designed with children’s privacy laws, such as COPPA, in mind. This is a design goal, not a legal certification.",
  "No ads, ever.",
  "We do not sell personal data.",
  "On-device by default: progress and personal notes stay on the device that made them.",
  "No accounts are needed to try the app.",
  "The AI practice partner is turned off for children under 13.",
];
