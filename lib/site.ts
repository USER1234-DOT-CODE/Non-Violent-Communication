/** App-wide names and the section map. "Heartwise" is a working title — change it here. */
export const APP_NAME = "Heartwise";
export const APP_TAGLINE = "Learn to say what matters, and hear what matters to others.";

export type Section = {
  href: string;
  title: string;
  kidTitle: string;
  emoji: string;
  description: string;
  group: "learn" | "practice" | "help" | "more";
  kidSafe: boolean; // shown in kid mode
};

export const SECTIONS: Section[] = [
  { href: "/path", title: "Learning path", kidTitle: "My path", emoji: "🗺️", description: "Five short units, one step at a time.", group: "learn", kidSafe: true },
  { href: "/learn", title: "Lessons", kidTitle: "Lessons", emoji: "📘", description: "Short, hands-on lessons on the four parts.", group: "learn", kidSafe: true },
  { href: "/stories", title: "Story scenes", kidTitle: "Stories", emoji: "🎭", description: "Choose what to say and see what happens.", group: "learn", kidSafe: true },
  { href: "/games", title: "Sorting games", kidTitle: "Games", emoji: "🎯", description: "Quick swipe games to train your ear.", group: "learn", kidSafe: true },
  { href: "/kids", title: "Kids corner", kidTitle: "Kids corner", emoji: "🦉", description: "Picture-first activities for ages 5–10.", group: "learn", kidSafe: true },
  { href: "/drills", title: "Translation drills", kidTitle: "Say it kindly", emoji: "🔁", description: "Turn blaming words into connecting words.", group: "practice", kidSafe: true },
  { href: "/practice", title: "AI practice partner", kidTitle: "Practice partner", emoji: "💬", description: "Role-play a real conversation and get coaching.", group: "practice", kidSafe: false },
  { href: "/review", title: "Quick review", kidTitle: "Remember game", emoji: "🔁", description: "Two-minute recall cards that come back just before you forget.", group: "practice", kidSafe: true },
  { href: "/checkin", title: "Feelings check-in", kidTitle: "How do I feel?", emoji: "🌡️", description: "Name what you feel and what you need, in under a minute.", group: "practice", kidSafe: true },
  { href: "/reflect", title: "Reflect & listen", kidTitle: "Quiet time", emoji: "🌙", description: "Journal, real-life missions, and guided audio.", group: "practice", kidSafe: true },
  { href: "/reference", title: "Feelings & needs", kidTitle: "Feelings & needs", emoji: "📚", description: "Look up words, decode tricky feelings.", group: "help", kidSafe: true },
  { href: "/tools", title: "In-the-moment tools", kidTitle: "Help me now", emoji: "🧰", description: "“I'm upset right now” and “Help me say it”.", group: "help", kidSafe: true },
  { href: "/grownups", title: "Parents & teachers", kidTitle: "For grown-ups", emoji: "🍎", description: "Lesson plans, family activities, licensing.", group: "more", kidSafe: false },
  { href: "/feedback", title: "Share feedback", kidTitle: "Feedback", emoji: "🧪", description: "Tell us what worked and what didn't.", group: "more", kidSafe: false },
  { href: "/about", title: "Privacy & about", kidTitle: "About", emoji: "🔐", description: "What's stored, how the AI works, and credits.", group: "more", kidSafe: false },
];
