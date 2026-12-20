// Fixed trigger words. Edit this list to change what the bot answers.
// - triggers: words/phrases (case-insensitive, whole-word match)
// - reply: text the bot sends
// - channelIds: optional; only reply in these channels (empty = everywhere)
export const AUTO_REPLY_COOLDOWN_MS = 30000; // per user, per rule

export const AUTO_REPLIES = [
  { triggers: ['hello', 'hi there', 'hi'], reply: 'Hi there, Darling!' },
  { triggers: ['rules'], reply: 'Please read the server rules channel, Darling~~~.' },
  { triggers: ['help me'], reply: 'Need help, my Darling? Ask and I will assist you myself, Darling.' },
  { triggers: ['Answer me Femme', "Reply to me"], reply: 'I am so sorry darling~~~' },
  { triggers: ['good bye', "bye"], reply: "I'll be waiting for you in hell..." },
  { triggers: ['fuck'], reply: "Hey, stop swearing Darling... That is bad!" },
];
