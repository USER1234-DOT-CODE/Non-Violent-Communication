/**
 * Choose-what-to-say story scenes. Original characters and wording.
 *
 * How the graph works:
 * - A node is one moment: a character speaks (optionally after a narration line).
 * - A node with `choices` is a decision point. The player picks what THEY say.
 *   The `label` is the player's line; `next` is the node that reacts to it.
 * - A decision point also has `predict`: before choosing, the player can guess
 *   how the character feels (3 chips). After choosing, we reveal what the
 *   character actually felt and needed. Predicting first is optional.
 * - A node with `ending` finishes the story.
 * - Each story has 3 decision points on the main paths.
 *
 * Styles: "blaming" escalates, "avoiding" fizzles, "connecting" (observation,
 * feeling, need, request, or an empathy guess) leads somewhere better, but
 * never fixes everything in one move.
 */

export type ChoiceStyle = "blaming" | "avoiding" | "connecting";

export type StoryChoice = {
  label: string; // what the player says, in the player's voice
  style: ChoiceStyle;
  why: string; // one-line reason, shown after the choice
  next: string; // id of the node that reacts
};

/** The predict-then-reveal moment on a decision point. */
export type Predict = {
  chips: [string, string, string]; // three feeling words; exactly one is `felt`
  felt: string; // what the character actually felt right now (one of `chips`)
  needed: string; // what the character needed, in plain words
};

export type StoryEnding = {
  title: string;
  reflection: string;
};

export type StoryNode = {
  speaker: string;
  emoji: string;
  text: string;
  narration?: string;
  choices?: StoryChoice[];
  predict?: Predict; // required on every node that has `choices`
  ending?: StoryEnding;
};

export type Story = {
  id: string;
  title: string;
  emoji: string;
  blurb: string;
  audience: "kids" | "grownups";
  start: string;
  nodes: Record<string, StoryNode>;
};

const playground: Story = {
  id: "playground",
  title: "Ball by the Fence",
  emoji: "⚽",
  blurb: "Two friends, one red ball, and a recess decision. You speak for Sam.",
  audience: "kids",
  start: "k_start",
  nodes: {
    k_start: {
      speaker: "Priya",
      emoji: "👧",
      narration: "It's recess. Priya has the only red ball, and she's holding it tight. Sam walks over, hoping for a turn.",
      text: "Mine! I got it first. Go find your own ball.",
      predict: { chips: ["Silly", "Worried", "Bored"], felt: "Worried", needed: "to feel safe about her ball and to stay in charge of it" },
      choices: [
        {
          label: "You're so selfish! You never share anything!",
          style: "blaming",
          why: "Calling her selfish makes her hold on tighter. Blame puts people on defense.",
          next: "k_b2",
        },
        {
          label: "Whatever. I didn't want to play anyway.",
          style: "avoiding",
          why: "Walking away is quick, but it doesn't tell her what you want.",
          next: "k_a2",
        },
        {
          label: "I see you're really into that ball. I feel left out when I can't play. Could we take turns, five kicks each?",
          style: "connecting",
          why: "You said what you noticed, how you feel, what you need, and asked for something doable.",
          next: "k_c2",
        },
      ],
    },

    k_b2: {
      speaker: "Priya",
      emoji: "👧",
      narration: "Her cheeks go red. She tucks the ball under her arm.",
      text: "Well, YOU'RE mean! Now I'm definitely not sharing.",
      predict: { chips: ["Hurt", "Proud", "Relaxed"], felt: "Hurt", needed: "to be treated kindly and to be heard" },
      choices: [
        {
          label: "Everybody says you're bossy. No wonder nobody wants to play with you.",
          style: "blaming",
          why: "Now it's a fight about who's meaner, and nobody gets to play.",
          next: "k_b3",
        },
        {
          label: "Ugh, forget it. Keep your dumb ball.",
          style: "avoiding",
          why: "Stomping off ends the talk, but you both leave upset.",
          next: "E_alone",
        },
        {
          label: "Wait. I got loud and said something mean. Sorry. I still want a turn. Can we figure it out?",
          style: "connecting",
          why: "Owning your part can cool things down, though she may still be upset.",
          next: "k_c3",
        },
      ],
    },

    k_a2: {
      speaker: "Priya",
      emoji: "👧",
      narration: "Sam shrugs and starts to walk off. Priya kicks the ball alone, but nobody is there to kick it back.",
      text: "...Wait, you're just leaving?",
      predict: { chips: ["Relieved", "Lonely", "Excited"], felt: "Lonely", needed: "company, and to know Sam still wants to play with her" },
      choices: [
        {
          label: "You never want to play anyway!",
          style: "blaming",
          why: "Blaming her for your leaving turns a small thing into a big one.",
          next: "k_b3",
        },
        {
          label: "Doesn't matter. I'll go play tag.",
          style: "avoiding",
          why: "Leaving again means the wish for a turn never gets said.",
          next: "E_alone",
        },
        {
          label: "Hang on. I walked off because I didn't know what to say. I do want a turn. Could we take turns?",
          style: "connecting",
          why: "Coming back and saying what you want gives her a clear choice.",
          next: "k_c3",
        },
      ],
    },

    k_c2: {
      speaker: "Priya",
      emoji: "👧",
      narration: "Priya blinks and looks at the ball, then at you.",
      text: "Five kicks? How do I know you won't run off with it?",
      predict: { chips: ["Unsure", "Annoyed", "Excited"], felt: "Unsure", needed: "to know she won't lose her ball, and to be treated fairly" },
      choices: [
        {
          label: "Good question. I'll kick it back every time. I just really want to play too. Deal?",
          style: "connecting",
          why: "You answered her worry and gave a reason you both care about.",
          next: "k_c3",
        },
        {
          label: "You always grab stuff, so probably not.",
          style: "blaming",
          why: "Guessing she'll mess up makes trust harder.",
          next: "k_b3",
        },
        {
          label: "Whatever. Keep it.",
          style: "avoiding",
          why: "Giving up fast leaves your need for a turn unmet.",
          next: "E_alone",
        },
      ],
    },

    k_b3: {
      speaker: "Priya",
      emoji: "👧",
      narration: "Two kids nearby have stopped to watch.",
      text: "Ugh, you're the worst. Stop talking to me!",
      predict: { chips: ["Upset", "Confident", "Curious"], felt: "Upset", needed: "space to calm down, and to feel respected" },
      choices: [
        {
          label: "Fine! I'm not your friend anymore.",
          style: "blaming",
          why: "Ending the friendship in anger escalates everything.",
          next: "E_fight",
        },
        {
          label: "Okay, bye.",
          style: "avoiding",
          why: "Quitting the talk fizzles it out, and nothing gets fixed.",
          next: "E_alone",
        },
        {
          label: "You're really upset, and I think my words hurt you. I want to play with you again. Can we try turns later, when we've both cooled off?",
          style: "connecting",
          why: "You named her feelings and a need, and left the door open without pushing.",
          next: "E_slow",
        },
      ],
    },

    k_c3: {
      speaker: "Priya",
      emoji: "👧",
      narration: "Priya looks at the ball, then at you. She's still a little grumpy, but she's listening.",
      text: "Okay... but you have to give it back when I say.",
      predict: { chips: ["Grumpy", "Hopeful", "Scared"], felt: "Grumpy", needed: "a fair deal she can trust, with a say in when the switch happens" },
      choices: [
        {
          label: "Deal. Want me to count the kicks out loud, so we both know when to switch?",
          style: "connecting",
          why: "A clear plan helps her feel in control, and you get a fair turn too.",
          next: "E_friends",
        },
        {
          label: "Sure, but you'll probably mess it up like always.",
          style: "blaming",
          why: "Even a yes gets soured by a jab, so she sulks through the turns.",
          next: "E_turns",
        },
        {
          label: "Whatever. I'll find a different ball.",
          style: "avoiding",
          why: "Turning away fizzles the deal, and nobody gets to play together.",
          next: "E_alone",
        },
      ],
    },

    E_fight: {
      speaker: "Recess bell",
      emoji: "🔔",
      text: "The bell rings. The ball stays under Priya's arm, and you walk off in different directions.",
      ending: {
        title: "Recess became a shouting match",
        reflection:
          "Blame made Priya defend herself, and then you were both arguing about who was meaner. Nobody got a turn. When someone feels blamed, they usually stop listening.",
      },
    },

    E_alone: {
      speaker: "Recess bell",
      emoji: "🔔",
      text: "The bell rings. Priya kicks the ball against the fence by herself. You play tag alone and feel a little left out.",
      ending: {
        title: "Everyone went their own way",
        reflection:
          "Walking away can feel like the easy option. But your wish for a turn never got said, and Priya never found out what you needed. Next time, try naming what you want.",
      },
    },

    E_slow: {
      speaker: "Priya",
      emoji: "👧",
      narration: "Priya hugs the ball and thinks about it for a long moment.",
      text: "Maybe later. You said something real, so I'll think about it.",
      ending: {
        title: "A slow start",
        reflection:
          "Owning your big feelings and saying what you need opened a door. Priya wasn't ready to say yes yet, and that's okay. Trust takes a few tries.",
      },
    },

    E_turns: {
      speaker: "Recess bell",
      emoji: "🔔",
      text: "You get a turn, but the kicks feel grumpy and short. It's better than nothing.",
      ending: {
        title: "Turns, with grumbles",
        reflection:
          "You got a turn, but the sharing felt sour. A jab with a yes makes the yes harder to enjoy. Requests go better when they include a plan both people can agree to.",
      },
    },

    E_friends: {
      speaker: "Priya",
      emoji: "👧",
      text: "Five kicks each! Counting out loud is kind of fun. Let's go!",
      ending: {
        title: "Back to playing",
        reflection:
          "You said what you noticed, how you felt, what you needed, and asked for something clear. Priya had a fair say too. Good plans often come from two people, not one.",
      },
    },
  },
};

const dinnerPhone: Story = {
  id: "dinner-phone",
  title: "Dinner, Phone Face-Up",
  emoji: "🍝",
  blurb: "A parent, a teen, and a phone that keeps buzzing. You play the parent.",
  audience: "grownups",
  start: "d_start",
  nodes: {
    d_start: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "Dinner is on the table. Alex's phone buzzes, then buzzes again. Alex hasn't looked up since you sat down.",
      text: "Hm? Yeah, I'm listening. One sec.",
      predict: { chips: ["Relaxed", "Torn", "Excited"], felt: "Torn", needed: "to stay connected with friends and not miss out" },
      choices: [
        {
          label: "You're always on that thing. You don't even care about this family.",
          style: "blaming",
          why: "Attacking character gets defensiveness, not a conversation.",
          next: "d_b2",
        },
        {
          label: "Fine. Whatever.",
          style: "avoiding",
          why: "Going quiet keeps the peace for a minute, but the worry stays.",
          next: "d_a2",
        },
        {
          label: "I notice the phone has been by your plate all dinner. I feel disappointed, because I was hoping to hear about your week. Could you put it face down for the next twenty minutes?",
          style: "connecting",
          why: "You described what you saw and how you feel, named a need, and made one clear request.",
          next: "d_c2",
        },
      ],
    },

    d_b2: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "Alex's jaw tightens. The screen lights up again.",
      text: "Oh my god, here we go. You literally always do this.",
      predict: { chips: ["Defensive", "Grateful", "Sleepy"], felt: "Defensive", needed: "to feel trusted and not judged" },
      choices: [
        {
          label: "Don't roll your eyes at me. You're being disrespectful.",
          style: "blaming",
          why: "This turns into a standoff, and now you're both defending yourselves.",
          next: "d_b3",
        },
        {
          label: "Okay. We're done here.",
          style: "avoiding",
          why: "Shutting down ends the talk, and the real worry never gets said.",
          next: "E_shut",
        },
        {
          label: "You're right, I came in hot. I'm sorry. I'm still worried about how much you're on it. Can we talk about it after dinner, calmly?",
          style: "connecting",
          why: "Repairing after blame helps, but Alex may still feel defensive.",
          next: "d_c3",
        },
      ],
    },

    d_a2: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "You go quiet. Alex thumbs out a reply and smiles at the screen.",
      text: "Cool. Can I be excused?",
      predict: { chips: ["Relieved", "Hurt", "Proud"], felt: "Relieved", needed: "to get out of the tension and not be stuck in a fight" },
      choices: [
        {
          label: "Sure, go. You're never around anyway.",
          style: "blaming",
          why: "A jab on the way out makes the next talk harder.",
          next: "d_b3",
        },
        {
          label: "Yeah, go ahead.",
          style: "avoiding",
          why: "Letting it go keeps the peace, but nothing changes at the table.",
          next: "E_empty",
        },
        {
          label: "Hang on. I notice I'm frustrated, and I miss hanging out with you. Could we agree on one phone-free meal this week?",
          style: "connecting",
          why: "Naming your need and asking for one specific thing gives Alex a real choice.",
          next: "d_c3",
        },
      ],
    },

    d_c2: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "Alex looks up for half a second, then back down.",
      text: "Ugh, okay. It's just a group chat. Everyone's waiting on me.",
      predict: { chips: ["Pressured", "Calm", "Excited"], felt: "Pressured", needed: "to not let friends down and to be seen as reliable" },
      choices: [
        {
          label: "I get that your friends matter. Can you tell me what's going on, and then we eat together for ten minutes?",
          style: "connecting",
          why: "You acknowledged their world and asked for something specific and short.",
          next: "d_c3",
        },
        {
          label: "Your friends can wait. Family comes first.",
          style: "blaming",
          why: "Framing it as friends versus family makes Alex pick a side.",
          next: "d_b3",
        },
        {
          label: "Fine. But I'm not happy about it.",
          style: "avoiding",
          why: "Saying you're unhappy and then dropping it leaves the problem where it was.",
          next: "E_empty",
        },
      ],
    },

    d_b3: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "Alex pushes back from the table. The chair scrapes.",
      text: "I'm not a little kid! You don't get to decide everything about my life.",
      predict: { chips: ["Angry", "Grateful", "Bored"], felt: "Angry", needed: "independence and a real say in their own life" },
      choices: [
        {
          label: "As long as you live under my roof, you follow my rules.",
          style: "blaming",
          why: "Power over a teen ends the talk, and Alex stops sharing.",
          next: "E_shut",
        },
        {
          label: "Whatever. Fine.",
          style: "avoiding",
          why: "Giving up leaves things tense for next time.",
          next: "E_shut",
        },
        {
          label: "That's fair. You're old enough to have a say, and I want to trust you. I'm worried, and I miss you. Can we make a phone plan for dinner together?",
          style: "connecting",
          why: "Acknowledging their need for a say, and sharing your worry, opens a real talk.",
          next: "E_slow",
        },
      ],
    },

    d_c3: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "Alex hesitates, then sets the phone face down. For now.",
      text: "Okay. Dinner's a little boring, though.",
      predict: { chips: ["Awkward", "Playful", "Furious"], felt: "Awkward", needed: "to feel that talking will be worth it, and not to be lectured" },
      choices: [
        {
          label: "I hear you. Tell me one good thing from today, and one hard thing?",
          style: "connecting",
          why: "A specific, open question invites real sharing instead of a lecture.",
          next: "E_connect",
        },
        {
          label: "Boring? Then maybe you can do the dishes too.",
          style: "blaming",
          why: "The joke lands as a jab, and the phone comes back out.",
          next: "E_back",
        },
        {
          label: "Okay. Let's eat.",
          style: "avoiding",
          why: "Dropping it fizzles the moment, and the phone goes back up.",
          next: "E_back",
        },
      ],
    },

    E_shut: {
      speaker: "Alex (16)",
      emoji: "🧑",
      text: "Whatever. I'm going to my room.",
      ending: {
        title: "The table went silent",
        reflection:
          "Criticism and eye-rolls pushed Alex away. Dinner ended with nobody talking, and the real worry, that you miss them, never came up.",
      },
    },

    E_empty: {
      speaker: "Alex (16)",
      emoji: "🧑",
      text: "Thanks for dinner.",
      ending: {
        title: "Quiet, and nothing changed",
        reflection:
          "Walking away or going quiet keeps the peace for a minute. But the thing you care about didn't get said, so tomorrow's dinner will probably look the same.",
      },
    },

    E_back: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "The phone is back on the table, screen up.",
      text: "Cool. Can I go now?",
      ending: {
        title: "The phone came back up",
        reflection:
          "A small jab can undo a good moment. Putting the phone down was a start, but when the sting outweighs the request, everyone drifts back to what feels comfortable.",
      },
    },

    E_slow: {
      speaker: "Alex (16)",
      emoji: "🧑",
      narration: "Alex is quiet for a long moment.",
      text: "...Okay. Maybe. I'll think about it.",
      ending: {
        title: "A rough start, an open door",
        reflection:
          "Blame got a bristly reaction, and your repair gave Alex a fair say. Trust rebuilds slowly. Expect a few tries, and don't expect the phone to vanish overnight.",
      },
    },

    E_connect: {
      speaker: "Alex (16)",
      emoji: "🧑",
      text: "Honestly? School's been a lot. Ask me again tomorrow.",
      ending: {
        title: "One real moment",
        reflection:
          "Describing what you see and feel, naming a need, and asking one open question gave Alex room to answer. The phone will still buzz later. That's realistic, and the door is open now.",
      },
    },
  },
};

export const STORIES: Story[] = [playground, dinnerPhone];

export const storyById = (id: string): Story | undefined => STORIES.find((s) => s.id === id);
