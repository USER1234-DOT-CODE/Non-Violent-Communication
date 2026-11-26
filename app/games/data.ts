/**
 * Content for the sorting games. Edit wording here, not in the page files.
 *
 * Each game has 6 items for teens and adults (`adult`) and 6 simpler items for kids (`kid`).
 * Teens get the adult list (see pickByAge in lib/age-mode.tsx).
 *
 * `rewrite` is the "connecting version": for judgments and thoughts, the same
 * experience said as an observation, a feeling and a need.
 */

export type SortSide = "observation" | "judgment" | "feeling" | "thought";

export type SortSideInfo = {
  value: SortSide;
  label: string;
  kidLabel: string;
  emoji: string;
  hint: string;
};

export type SortItem = {
  id: string;
  text: string;
  answer: SortSide;
  explanation: string; // one sentence, shown after answering
  rewrite?: string; // judgments and thoughts only
};

export type SortGame = {
  id: "obs-vs-judgment" | "feeling-vs-thought";
  title: string;
  description: string;
  kidDescription: string;
  emoji: string;
  left: SortSideInfo;
  right: SortSideInfo;
  items: { adult: SortItem[]; kid: SortItem[] };
};

export const SORT_GAMES: SortGame[] = [
  {
    id: "obs-vs-judgment",
    title: "Observation or judgment?",
    description: "Is this sentence a camera-style fact, or a label on a person?",
    kidDescription: "Is this a fact we could see, or a name we gave someone?",
    emoji: "📷",
    left: {
      value: "observation",
      label: "Observation",
      kidLabel: "What I saw",
      emoji: "📷",
      hint: "What a camera could record",
    },
    right: {
      value: "judgment",
      label: "Judgment",
      kidLabel: "A label",
      emoji: "🏷️",
      hint: "A label, a guess, or a verdict",
    },
    items: {
      adult: [
        {
          id: "late-judgment",
          text: "You're always late.",
          answer: "judgment",
          explanation: "“Always” sums up a whole pattern as a label, and no single moment in it can be checked.",
          rewrite: "On Monday and Wednesday you arrived after 7:00. I felt worried, because I need to know when to expect you.",
        },
        {
          id: "late-observation",
          text: "You arrived at 7:20, and we'd planned 7:00.",
          answer: "observation",
          explanation: "“7:20” and “7:00” are times anyone with a clock could check.",
        },
        {
          id: "work-judgment",
          text: "You don't care about my work.",
          answer: "judgment",
          explanation: "“Don't care” is a guess about what is going on inside someone else.",
          rewrite: "When I shared my project and you kept scrolling on your phone, I felt discouraged, because I need to feel heard.",
        },
        {
          id: "interrupt-observation",
          text: "You interrupted me three times in that meeting.",
          answer: "observation",
          explanation: "“Three times” counts what happened without guessing at why.",
        },
        {
          id: "selfish-judgment",
          text: "You're so selfish.",
          answer: "judgment",
          explanation: "“Selfish” puts a label on a whole person instead of on one thing they did.",
          rewrite: "You ate the last slice without asking me. I felt disappointed, because I was hoping to share it with you.",
        },
        {
          id: "dishes-observation",
          text: "The dishes were still in the sink at 9 p.m.",
          answer: "observation",
          explanation: "“9 p.m.” and “the sink” are facts we could both see, so this is a clear observation.",
        },
      ],
      kid: [
        {
          id: "k-messy-judgment",
          text: "You're so messy!",
          answer: "judgment",
          explanation: "“So messy” is a label for the whole person, not something we can point to.",
          rewrite: "Your shoes are on the stairs. I feel grumpy, because I like the stairs clear so nobody trips.",
        },
        {
          id: "k-toys-observation",
          text: "There are toys all over the living room floor.",
          answer: "observation",
          explanation: "“Toys all over the living room floor” is something you could point to.",
        },
        {
          id: "k-mean-judgment",
          text: "You're mean.",
          answer: "judgment",
          explanation: "“Mean” is a name for a whole person, and it doesn't tell us what happened.",
          rewrite: "You pushed me in the line. I felt hurt, because I want to feel safe at school.",
        },
        {
          id: "k-crayon-observation",
          text: "You took the red crayon and didn't give it back.",
          answer: "observation",
          explanation: "“Took the red crayon” and “didn't give it back” tell what happened.",
        },
        {
          id: "k-friend-judgment",
          text: "You're a great friend!",
          answer: "judgment",
          explanation: "“Great friend” is still a judgment: it sums someone up in one word, even a nice one.",
          rewrite: "You shared your snack with me. I felt happy, because I like being included.",
        },
        {
          id: "k-dinner-observation",
          text: "You didn't answer when I called you for dinner.",
          answer: "observation",
          explanation: "“Didn't answer when I called” is a moment we could replay, so it describes what happened.",
        },
      ],
    },
  },
  {
    id: "feeling-vs-thought",
    title: "Feeling or thought in disguise?",
    description: "Is this a real feeling, or a story about what someone did?",
    kidDescription: "Is this a feeling inside me, or a thought about someone else?",
    emoji: "💭",
    left: {
      value: "feeling",
      label: "Feeling",
      kidLabel: "How I feel",
      emoji: "💛",
      hint: "An emotion inside you",
    },
    right: {
      value: "thought",
      label: "Thought",
      kidLabel: "A thought",
      emoji: "💭",
      hint: "A story about what someone did or thinks",
    },
    items: {
      adult: [
        {
          id: "f-sad",
          text: "I feel sad.",
          answer: "feeling",
          explanation: "“Sad” is a feeling word, so it names something you feel inside.",
        },
        {
          id: "t-dont-care",
          text: "I feel like you don't care.",
          answer: "thought",
          explanation: "“Like you don't care” is a guess about what someone thinks, so it's a thought in disguise.",
          rewrite: "I feel lonely when I don't hear back from you, because I need to feel close to you.",
        },
        {
          id: "t-ignored",
          text: "I feel ignored.",
          answer: "thought",
          explanation: "“Ignored” describes what we think someone did to us, not what is happening inside us.",
          rewrite: "I feel sad when we talk and you keep looking at your phone, because I need to feel listened to.",
        },
        {
          id: "f-nervous",
          text: "I feel nervous about the presentation.",
          answer: "feeling",
          explanation: "“Nervous” is a feeling in the body and heart, and naming it is enough.",
        },
        {
          id: "t-attacked",
          text: "I feel attacked.",
          answer: "thought",
          explanation: "“Attacked” is a story about what someone is doing to us, so it's a thought.",
          rewrite: "I feel worried when voices get loud, because I need to feel safe enough to talk.",
        },
        {
          id: "f-disappointed",
          text: "I feel disappointed.",
          answer: "feeling",
          explanation: "“Disappointed” is a feeling that shows up when things don't go the way we hoped.",
        },
      ],
      kid: [
        {
          id: "k-f-sad",
          text: "I feel sad.",
          answer: "feeling",
          explanation: "“Sad” is a feeling you have inside.",
        },
        {
          id: "k-t-dont-care",
          text: "I feel like you don't care.",
          answer: "thought",
          explanation: "“Like you don't care” is a guess about what someone thinks, so it's a thought.",
          rewrite: "I feel sad when you don't say hi to me, because I want us to be friends.",
        },
        {
          id: "k-t-ignored",
          text: "I feel ignored.",
          answer: "thought",
          explanation: "“Ignored” is what we think someone did, not a feeling inside us.",
          rewrite: "I feel lonely when nobody asks me to play, because I want friends to play with.",
        },
        {
          id: "k-f-happy",
          text: "I feel happy.",
          answer: "feeling",
          explanation: "“Happy” is a feeling you can name.",
        },
        {
          id: "k-t-mean",
          text: "I feel like you're being mean.",
          answer: "thought",
          explanation: "“Being mean” is a guess about what someone is doing, so it's a thought.",
          rewrite: "You grabbed the ball from me. I felt mad, because I want a turn too.",
        },
        {
          id: "k-f-scared",
          text: "I feel scared.",
          answer: "feeling",
          explanation: "“Scared” is a feeling, and it's okay to have it.",
        },
      ],
    },
  },
];

export function getSortGame(id: string): SortGame | undefined {
  return SORT_GAMES.find((g) => g.id === id);
}
