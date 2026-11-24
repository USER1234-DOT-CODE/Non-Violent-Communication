/**
 * Lesson content for /learn. Edit wording here, not in the UI.
 *
 * Every piece of text has a `kid` and an `adult` version. Teens get the adult wording.
 * Scene dialogue is shared by all ages (kept short and plain).
 * Feedback explanations are written for the answer they belong to.
 */

export type Bilingual = { kid: string; adult: string };

export type UnitId = "observations" | "feelings" | "needs" | "requests";

export type Unit = {
  id: UnitId;
  title: string;
  kidTitle: string;
  emoji: string;
  blurb: Bilingual;
  /** Only built units link to a lesson. Others show "Coming soon". */
  built: boolean;
};

export const UNITS: Unit[] = [
  {
    id: "observations",
    title: "Observations",
    kidTitle: "What I saw",
    emoji: "👀",
    blurb: {
      kid: "Say what you see and hear, without the story.",
      adult: "Describe what happened in checkable facts, without judgment.",
    },
    built: true,
  },
  {
    id: "feelings",
    title: "Feelings",
    kidTitle: "How I feel",
    emoji: "💛",
    blurb: {
      kid: "Find the feeling word, not the blame word.",
      adult: "Tell the difference between feelings and thoughts about what others did.",
    },
    built: true,
  },
  {
    id: "needs",
    title: "Needs",
    kidTitle: "What matters to me",
    emoji: "🌱",
    blurb: {
      kid: "Find out what you need underneath the feeling.",
      adult: "Connect feelings to the needs that give rise to them.",
    },
    built: false,
  },
  {
    id: "requests",
    title: "Requests",
    kidTitle: "What I'd like",
    emoji: "🙏",
    blurb: {
      kid: "Ask for something small and doable.",
      adult: "Make clear, doable requests that the other person can say no to.",
    },
    built: false,
  },
];

export type SceneLine = { speaker: string; emoji: string; text: string };

export type ExplainCard = {
  title: Bilingual;
  body: Bilingual;
  /** Show the faux-feelings examples (from lib/nvc-data.ts) under this card. */
  showFauxFeelings?: boolean;
  /** Show the feeling chips (from lib/nvc-data.ts) under this card. */
  showFeelingGroups?: boolean;
};

export type Choice = {
  text: string;
  correct: boolean;
  /** Explanation shown instantly after this choice is tapped. */
  why: Bilingual;
};

export type Check = {
  question: Bilingual;
  choices: Choice[];
};

export type Lesson = {
  id: string;
  unitId: UnitId;
  title: string;
  emoji: string;
  intro: Bilingual;
  scene: {
    title: string;
    lines: SceneLine[];
  };
  cards: ExplainCard[];
  checks: Check[];
  mission: { title: Bilingual; body: Bilingual };
};

export const LESSONS: Lesson[] = [
  {
    id: "observations",
    unitId: "observations",
    title: "Observations",
    emoji: "👀",
    intro: {
      kid: "Learn to say only what a camera would see.",
      adult: "Learn to separate what happened from the story you add to it.",
    },
    scene: {
      title: "Cups and couch",
      lines: [
        { speaker: "Ava", emoji: "🧢", text: "You're so messy! You never clean up." },
        { speaker: "Jun", emoji: "🎒", text: "Hmm. I see two cups by the couch since this morning." },
        { speaker: "Ava", emoji: "🧢", text: "Oh. Right, I left them there. I'll take them now." },
      ],
    },
    cards: [
      {
        title: { kid: "What is an observation?", adult: "What an observation is" },
        body: {
          kid: "An observation is what a camera would see or a microphone would hear. Just the facts, no story added.",
          adult: "An observation names what could be recorded by a camera or microphone, with no conclusion added about the person.",
        },
      },
      {
        title: { kid: "Sneaky story words", adult: "Judgments hide in ordinary words" },
        body: {
          kid: "Words like messy, lazy, rude, or never are stories. A camera can't record 'lazy', but it can record a sink full of dishes.",
          adult: "Words like messy, lazy, rude, always, or never are evaluations. Others may disagree with them, so they don't work as shared facts.",
        },
      },
      {
        title: { kid: "Swap in the camera version", adult: "Swap in the checkable version" },
        body: {
          kid: "'You never clean up' becomes 'I see two cups by the couch.' Say when and where, and keep it short.",
          adult: "Try 'When I see/hear ___ at ___.' A specific time or place makes it easier to hear and to check.",
        },
      },
    ],
    checks: [
      {
        question: {
          kid: "Which one is a camera-style observation?",
          adult: "Which sentence is an observation (what a camera would record)?",
        },
        choices: [
          {
            text: "You're so lazy.",
            correct: false,
            why: {
              kid: "'Lazy' is a story about the person. A camera can't see lazy.",
              adult: "'Lazy' is a judgment about who the person is, not something a camera records.",
            },
          },
          {
            text: "The dishes have been in the sink since Monday.",
            correct: true,
            why: {
              kid: "Yes! That's something you could see, with a day you could point to.",
              adult: "Yes. It names a visible state and a time, with no conclusion attached.",
            },
          },
          {
            text: "You never help me.",
            correct: false,
            why: {
              kid: "'Never' is a big story word. It's hard to check, so it sounds like blame.",
              adult: "'Never' is an exaggeration. It turns one moment into a sweeping claim about the person.",
            },
          },
        ],
      },
      {
        question: {
          kid: "Which is the best way to say 'you always interrupt me'?",
          adult: "Which is the most useful way to describe the interrupting?",
        },
        choices: [
          {
            text: "You're so rude for interrupting.",
            correct: false,
            why: {
              kid: "'Rude' is a judgment. It tells the other person who they are.",
              adult: "'Rude' is a label. It invites defensiveness and doesn't say what happened.",
            },
          },
          {
            text: "In the last meeting, you started talking before I finished my sentence.",
            correct: true,
            why: {
              kid: "Yes! It says where and what happened, like a video clip.",
              adult: "Yes. It names a specific moment you could both check.",
            },
          },
          {
            text: "You always interrupt, every single time.",
            correct: false,
            why: {
              kid: "'Always' and 'every single time' are big story words. Try one moment instead.",
              adult: "'Always' stretches one moment into a pattern. Naming a specific moment is clearer.",
            },
          },
        ],
      },
    ],
    mission: {
      title: { kid: "Spot one thing today", adult: "One camera-style sentence today" },
      body: {
        kid: "Today, spot one thing with your eyes or ears, like 'I saw a red bike by the door.' Say it out loud to a grown-up.",
        adult: "Today, notice one moment where you were tempted to add a judgment. Write or say it as 'I saw/heard ___ at ___.'",
      },
    },
  },
  {
    id: "feelings",
    unitId: "feelings",
    title: "Feelings",
    emoji: "💛",
    intro: {
      kid: "Find the feeling word inside you, not the blame word.",
      adult: "Tell feelings apart from thoughts that sound like feelings.",
    },
    scene: {
      title: "Bike ride",
      lines: [
        { speaker: "Priya", emoji: "🌻", text: "I feel like you never want to play with me." },
        { speaker: "Leo", emoji: "🚲", text: "Oh! I didn't know that. What do you feel, really?" },
        { speaker: "Priya", emoji: "🌻", text: "I feel lonely. I wanted you to notice me." },
      ],
    },
    cards: [
      {
        title: { kid: "Feelings live inside you", adult: "What a feeling is" },
        body: {
          kid: "A feeling is a word like happy, sad, scared, or mad. It's something inside you, and it's yours.",
          adult: "A feeling is an emotion inside you, such as happy, sad, scared, or mad. It describes your inside, not what someone did.",
        },
      },
      {
        title: { kid: "'I feel like you...' is a thought", adult: "'I feel like you...' is a thought" },
        body: {
          kid: "'I feel like you never...' sounds like a feeling, but it's really a thought about what someone did. 'I feel ignored' is a thought too.",
          adult: "'I feel like you...' and 'I feel ignored' sound like feelings, but they are interpretations of what someone did. Look for the feeling underneath.",
        },
        showFauxFeelings: true,
      },
      {
        title: { kid: "Find the feeling underneath", adult: "Find the feeling underneath" },
        body: {
          kid: "Try 'I feel ___' with a feeling word from this list. Lonely, worried, happy, or mad are all feelings.",
          adult: "Once you see the thought, ask what you feel underneath it. These are some common feeling words, grouped by how they tend to show up.",
        },
        showFeelingGroups: true,
      },
    ],
    checks: [
      {
        question: {
          kid: "Which one is a feeling word, not a thought?",
          adult: "Which sentence names a feeling rather than a thought?",
        },
        choices: [
          {
            text: "I feel ignored.",
            correct: false,
            why: {
              kid: "'Ignored' tells what you think someone did to you. It's a thought, so look for the feeling under it.",
              adult: "'Ignored' is an interpretation of someone's behavior. The feeling underneath might be lonely or sad.",
            },
          },
          {
            text: "I feel lonely.",
            correct: true,
            why: {
              kid: "Yes! 'Lonely' is a feeling that lives inside you.",
              adult: "Yes. 'Lonely' names an emotion without blaming anyone.",
            },
          },
          {
            text: "I feel like you're not listening.",
            correct: false,
            why: {
              kid: "This one has 'you' in it. It's a thought about what the other person does.",
              adult: "'I feel like you...' puts a judgment about the other person in the feeling slot.",
            },
          },
        ],
      },
      {
        question: {
          kid: "Your friend says, 'I feel like you don't want me here.' What's a kind reply?",
          adult: "Someone says, 'I feel like you don't want me here.' Which reply best hears the feeling?",
        },
        choices: [
          {
            text: "That's not true. Stop being dramatic.",
            correct: false,
            why: {
              kid: "That shuts the friend down. Try to find the feeling first.",
              adult: "This dismisses the feeling and argues with the thought, which usually shuts the conversation down.",
            },
          },
          {
            text: "Are you feeling lonely and wishing we'd include you?",
            correct: true,
            why: {
              kid: "Yes! You guessed the feeling and the need under it, and your friend can say if you got it right.",
              adult: "Yes. It reflects a likely feeling and need, and leaves room for the other person to correct you.",
            },
          },
          {
            text: "Okay, whatever.",
            correct: false,
            why: {
              kid: "That ends the talk. Try asking about the feeling.",
              adult: "This closes the door. Reflecting the feeling keeps the connection open.",
            },
          },
        ],
      },
    ],
    mission: {
      title: { kid: "Finish the sentence", adult: "Catch one thought today" },
      body: {
        kid: "Today, finish this sentence out loud once: 'I feel ___ when ___.' Pick a feeling word from the list.",
        adult: "Today, catch one 'I feel like you...' or 'I feel ignored' that comes to mind. Finish it with the feeling underneath, like 'I feel lonely when...'.",
      },
    },
  },
];

export const getLesson = (id: string): Lesson | undefined => LESSONS.find((l) => l.id === id);
