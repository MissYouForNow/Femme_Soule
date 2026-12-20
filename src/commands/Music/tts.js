import { SlashCommandBuilder, MessageFlags } from 'discord.js';
import { InteractionHelper } from '../../utils/interactionHelper.js';
import { speakText, replyMusicSuccess } from '../../services/music/musicActions.js';

export default {
    slashOnly: true,
    category: 'Music',
    data: new SlashCommandBuilder()
        .setName('tts')
        .setDescription('Speak a message in your voice channel')
        .addStringOption((opt) =>
            opt.setName('text').setDescription('What to say').setRequired(true).setMaxLength(200),
        ),

    async execute(interaction, config, client) {
        const deferred = await InteractionHelper.safeDefer(interaction, { flags: MessageFlags.Ephemeral });
        if (!deferred) {
            return;
        }

        const embed = await speakText(client, interaction, interaction.options.getString('text'));
        await replyMusicSuccess(interaction, embed);
    },
};
