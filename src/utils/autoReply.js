import { AUTO_REPLIES, AUTO_REPLY_COOLDOWN_MS } from '../config/autoReplies.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const rules = AUTO_REPLIES.map((rule, index) => ({
  ...rule,
  index,
  regex: new RegExp(`(?<![\\w])(?:${rule.triggers.map(escapeRegex).join('|')})(?![\\w])`, 'i'),
}));

const lastReply = new Map();

export async function handleAutoReply(message) {
  const content = message.content;
  if (!content) return false;

  for (const rule of rules) {
    if (rule.channelIds?.length && !rule.channelIds.includes(message.channelId)) continue;
    if (!rule.regex.test(content)) continue;

    const key = `${message.author.id}:${rule.index}`;
    const now = Date.now();
    if (now - (lastReply.get(key) || 0) < AUTO_REPLY_COOLDOWN_MS) return false;
    lastReply.set(key, now);

    await message.reply({ content: rule.reply, allowedMentions: { repliedUser: false } });
    return true;
  }
  return false;
}
