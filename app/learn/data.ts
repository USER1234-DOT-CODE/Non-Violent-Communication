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
    built: true,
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
    built: true,
  },
];

export type SceneLine = { speaker: string; emoji: string; text: string };

/** A one-tap "What do you think?" question shown before the card's explanation. */
export type Warmup = {
  question: Bilingual;
  /** Any tap is fine (this is a guess, not a test). Include "Not sure yet" so guessing feels safe. */
  options: Bilingual[];
};

export type ExplainCard = {
  title: Bilingual;
  body: Bilingual;
  /** Optional retrieval-first question. The explanation stays hidden until the learner taps an option. */
  warmup?: Warmup;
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
        warmup: {
          question: { kid: "What do you think an observation is?", adult: "Before we start: what do you think an observation is?" },
          options: [
            { kid: "Something a camera could record", adult: "Something a camera or microphone could record" },
            { kid: "What I think about someone", adult: "An opinion about who someone is" },
            { kid: "A guess about why someone did it", adult: "A guess about someone's motives" },
            { kid: "Not sure yet", adult: "Not sure yet" },
          ],
        },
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
        warmup: {
          question: { kid: "Which of these is a feeling word?", adult: "Which of these names a feeling?" },
          options: [
            { kid: "Lonely", adult: "Lonely" },
            { kid: "Ignored", adult: "Ignored" },
            { kid: "Like you never listen", adult: "'I feel like you never listen'" },
            { kid: "Not sure yet", adult: "Not sure yet" },
          ],
        },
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
  {
    id: "needs",
    unitId: "needs",
    title: "Needs",
    emoji: "🌱",
    intro: {
      kid: "Find what matters to you underneath the feeling.",
      adult: "Tell needs apart from the strategies people use to meet them.",
    },
    scene: {
      title: "Last apple",
      lines: [
        { speaker: "Sam", emoji: "🍎", text: "I feel grumpy. I was really hoping to get the last apple." },
        { speaker: "Ruby", emoji: "🌻", text: "Oh. What matters most to you about it? Is it being hungry, or something else?" },
        { speaker: "Sam", emoji: "🍎", text: "I need things to feel fair. I want us to take turns with the snacks." },
      ],
    },
    cards: [
      {
        title: { kid: "Needs are what everyone wants", adult: "What a need is" },
        body: {
          kid: "A need is something every person needs to feel okay, like food, rest, fun, friends, or fairness. Everybody has the same needs, even if we get them in different ways.",
          adult: "A need is a universal part of being human, such as rest, connection, fairness, meaning, or safety. Needs are the same for everyone, even though people meet them in different ways.",
        },
        warmup: {
          question: { kid: "What do you think a need is?", adult: "Before we start: what do you think a need is?" },
          options: [
            { kid: "Something everyone needs to feel okay", adult: "Something every person needs in order to thrive" },
            { kid: "Something you only get if you're good", adult: "Something earned by behaving well" },
            { kid: "A thing I want, like a new bike", adult: "A specific thing I want, like a new car" },
            { kid: "Not sure yet", adult: "Not sure yet" },
          ],
        },
      },
      {
        title: { kid: "A strategy is one specific action", adult: "A strategy is one way to meet a need" },
        body: {
          kid: "A strategy is one thing a person does to get a need met. 'Ben shares his snack with me' is a strategy. The need behind it might be fairness, fun, or care.",
          adult: "A strategy is a specific action a person takes to meet a need, such as 'Ben shares his snack with me.' Many strategies can meet the same need, and a strategy can change while the need stays the same.",
        },
      },
      {
        title: { kid: "Is it a need or a strategy?", adult: "Test: could another action meet it?" },
        body: {
          kid: "Ask: could a different action meet this too? If yes, it's probably a need. 'Feeling cared for' is a need. 'My sister stops talking right now' is one strategy.",
          adult: "A need is general enough that many actions could meet it. A strategy names a particular person doing a particular thing. 'Feeling cared for' is a need. 'My sister stops talking right now' is a strategy.",
        },
      },
    ],
    checks: [
      {
        question: {
          kid: "Which one is a need, not a strategy?",
          adult: "Which one names a need rather than a specific strategy?",
        },
        choices: [
          {
            text: "Ben shares his snack with me.",
            correct: false,
            why: {
              kid: "This is one specific thing Ben does, so it's a strategy. Ask what need it might meet, like fairness or care.",
              adult: "This names one specific person doing one specific action. That is a strategy. Ask what need it might meet.",
            },
          },
          {
            text: "Feeling cared for.",
            correct: true,
            why: {
              kid: "Yes! 'Feeling cared for' is a need. Lots of different actions could help meet it.",
              adult: "Yes. 'Feeling cared for' is general. Many different strategies could meet it.",
            },
          },
          {
            text: "Ben should let me have the last apple.",
            correct: false,
            why: {
              kid: "'Ben should let me' tells Ben what to do. That's a strategy about one person's action.",
              adult: "'Ben should let me have it' is a specific strategy that asks one person to act. The need under it could be fairness or fun.",
            },
          },
        ],
      },
      {
        question: {
          kid: "Your friend says, 'I'm tired. I need a break before the test.' Which reply hears the need?",
          adult: "A friend says, 'I'm tired and need a break before the test.' Which reply hears the need?",
        },
        choices: [
          {
            text: "Stop complaining. Everyone is stressed.",
            correct: false,
            why: {
              kid: "That argues with the feeling and skips the need. Try asking what they need, like rest.",
              adult: "This argues with the feeling and skips the need. It shuts the conversation down.",
            },
          },
          {
            text: "Sounds like you need rest. Want to take a ten-minute break together?",
            correct: true,
            why: {
              kid: "Yes! You named the need (rest) and offered one strategy. Your friend can say yes or pick a different one.",
              adult: "Yes. It names the need (rest) and offers one strategy. The other person can accept it, change it, or decline.",
            },
          },
          {
            text: "Okay, forget about the test.",
            correct: false,
            why: {
              kid: "That drops the need. Your friend still needs rest, even if the test is off.",
              adult: "This drops the need without meeting it. The person is still tired.",
            },
          },
        ],
      },
    ],
    mission: {
      title: { kid: "Find the need under a wish", adult: "Name the need behind a strategy" },
      body: {
        kid: "Today, pick one thing you wanted, like a snack or a turn. Ask yourself what need it could meet, like fun or fairness. Say it out loud, like 'I want a turn because I want fun.'",
        adult: "Today, notice one strategy you or someone else used, like 'She went to bed early.' Name the need it may have met, like rest or peace. Check whether another strategy could meet it too.",
      },
    },
  },
  {
    id: "requests",
    unitId: "requests",
    title: "Requests",
    emoji: "🙏",
    intro: {
      kid: "Ask for something small that someone can actually do.",
      adult: "Turn a need into a clear, doable request the other person can say no to.",
    },
    scene: {
      title: "Swing turn",
      lines: [
        { speaker: "Priya", emoji: "🌻", text: "Leo, you've been on the swing the whole time!" },
        { speaker: "Leo", emoji: "🚲", text: "Oh, you want a turn? What would you like me to do?" },
        { speaker: "Priya", emoji: "🌻", text: "Could you swing for five more minutes, and then let me have a turn?" },
      ],
    },
    cards: [
      {
        title: { kid: "A request is a clear ask", adult: "What a request is" },
        body: {
          kid: "A request is a clear ask for something you want, like 'Would you take a turn in five minutes?' The other person can say yes or no.",
          adult: "A request names a specific action you would like someone to take, now or soon. It is open: the other person can say yes, say no, or offer something different.",
        },
        warmup: {
          question: { kid: "What makes a request easy to say yes to?", adult: "What do you think makes a request easy to say yes to?" },
          options: [
            { kid: "It's clear and small enough to do right now", adult: "It is clear, specific, and doable right now" },
            { kid: "It's a big wish that could take forever", adult: "It is a broad wish about how someone should be" },
            { kid: "It tells the other person they're wrong", adult: "It tells the other person what's wrong with them" },
            { kid: "Not sure yet", adult: "Not sure yet" },
          ],
        },
      },
      {
        title: { kid: "Ask for something you can see", adult: "Positive, specific, doable now" },
        body: {
          kid: "Say what you want the other person to do, not what you don't want. 'Please put your cup on the counter' is better than 'Stop being messy.'",
          adult: "Ask for something positive (what you want, not what you don't want), specific (someone could picture doing it), and doable now or soon. 'Please put the two cups in the sink before dinner' does all three. 'Stop being messy' does none.",
        },
      },
      {
        title: { kid: "A request can be a no", adult: "A request leaves room for no" },
        body: {
          kid: "If the answer is no, that's okay. Ask what they need, then try a different ask. A demand is different. It sounds like 'or else,' and a no isn't allowed.",
          adult: "A request leaves room for no. If the answer is no, listen for the need behind it and try another request. A demand means a no would bring punishment or blame.",
        },
      },
    ],
    checks: [
      {
        question: {
          kid: "Which one is a clear, doable request?",
          adult: "Which sentence is a clear, positive, doable request?",
        },
        choices: [
          {
            text: "Be nicer to me.",
            correct: false,
            why: {
              kid: "'Nicer' is vague, so it's hard to know what to do. Try naming one thing, like 'Please say hi when you come in.'",
              adult: "'Be nicer' is vague and judgmental. It doesn't say what action would help.",
            },
          },
          {
            text: "Would you put your shoes by the door when you get home?",
            correct: true,
            why: {
              kid: "Yes! It asks for one clear thing that's doable, and the other person can say yes or no.",
              adult: "Yes. It names a specific, positive action with a time, and the other person is free to say no.",
            },
          },
          {
            text: "You need to stop leaving your shoes everywhere forever.",
            correct: false,
            why: {
              kid: "'Forever' and 'stop' make it a demand. It says what not to do, and it's hard to do all at once.",
              adult: "'Forever' and 'stop' make it a demand about the person's whole pattern. It leaves no room for a no.",
            },
          },
        ],
      },
      {
        question: {
          kid: "Your friend says no to your request. What's the best next step?",
          adult: "The other person says no to your request. Which response keeps the door open?",
        },
        choices: [
          {
            text: "Fine, then I won't help you again.",
            correct: false,
            why: {
              kid: "That's a threat. It turns a no into a punishment, so it's a demand, not a request.",
              adult: "That's a threat. Turning a no into a penalty makes the request a demand.",
            },
          },
          {
            text: "Okay. What would make it work for you?",
            correct: true,
            why: {
              kid: "Yes! You respected the no and asked what they need, so you can try a new request together.",
              adult: "Yes. It respects the no and invites their need, so you can make a new, doable request together.",
            },
          },
          {
            text: "Ugh, you always say no.",
            correct: false,
            why: {
              kid: "'Always' is a story word, and it sounds like blame. Try asking what they'd be willing to do.",
              adult: "'Always' is a judgment. It shuts the conversation down when a no could start a better request.",
            },
          },
        ],
      },
    ],
    mission: {
      title: { kid: "Make one small ask", adult: "Make one request you can hear a no to" },
      body: {
        kid: "Today, make one small, clear ask of someone. Say what you want them to do, and when. Then listen to their answer, even if it's no.",
        adult: "Today, turn one wish into a request. Make it positive, specific, and doable now. Say it, then listen to the answer. If it's a no, ask what need they have.",
      },
    },
  },
];

export const getLesson = (id: string): Lesson | undefined => LESSONS.find((l) => l.id === id);
