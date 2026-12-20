import { getGuildConfig } from '../config/guildConfig.js';
import { speakText } from './musicActions.js';
import { logger } from '../../utils/logger.js';

const MAX_TTS_LENGTH = 200;

function cleanForSpeech(message) {
    let text = message.cleanContent || '';
    text = text
        .replace(/https?:\/\/\S+/gi, ' link ')
        .replace(/<a?:(\w+):\d+>/g, '$1')
        .replace(/[*_~`|>#]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    return text.slice(0, MAX_TTS_LENGTH);
}

/**
 * Reads messages in the guild's configured TTS channel aloud in the author's voice channel.
 * Returns true when the message was handled as TTS.
 */
export async function handleTtsChannelMessage(message, client, prefix) {
    const config = await getGuildConfig(client, message.guild.id);
    const ttsChannelId = config?.ttsChannelId;
    if (!ttsChannelId || message.channel.id !== ttsChannelId) {
        return false;
    }

    if (prefix && message.content.startsWith(prefix)) {
        return false;
    }

    if (!message.member?.voice?.channel) {
        return true;
    }

    const text = cleanForSpeech(message);
    if (!text) {
        return true;
    }

    try {
        await speakText(client, {
            guild: message.guild,
            member: message.member,
            channel: message.channel,
            user: message.author,
        }, text);
    } catch (error) {
        logger.warn(`Auto-TTS failed in guild ${message.guild.id}: ${error.message}`);
        await message.react('❌').catch(() => {});
    }
    return true;
}
