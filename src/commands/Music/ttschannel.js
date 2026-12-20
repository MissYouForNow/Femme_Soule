import { SlashCommandBuilder, ChannelType, PermissionFlagsBits, MessageFlags } from 'discord.js';
import { InteractionHelper } from '../../utils/interactionHelper.js';
import { successEmbed } from '../../utils/embeds.js';
import { setConfigValue } from '../../services/config/guildConfig.js';
import { replyMusicSuccess } from '../../services/music/musicActions.js';

export default {
    slashOnly: true,
    category: 'Music',
    data: new SlashCommandBuilder()
        .setName('ttschannel')
        .setDescription('Read messages from a text channel aloud in voice')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
        .setDMPermission(false)
        .addSubcommand((sub) =>
            sub
                .setName('set')
                .setDescription('Speak every message sent in this channel to the sender\'s voice channel')
                .addChannelOption((opt) =>
                    opt
                        .setName('channel')
                        .setDescription('Text channel to read aloud')
                        .addChannelTypes(ChannelType.GuildText)
                        .setRequired(true),
                ),
        )
        .addSubcommand((sub) =>
            sub.setName('off').setDescription('Stop reading a channel aloud'),
        ),

    async execute(interaction, config, client) {
        const deferred = await InteractionHelper.safeDefer(interaction, { flags: MessageFlags.Ephemeral });
        if (!deferred) {
            return;
        }

        const sub = interaction.options.getSubcommand();
        if (sub === 'set') {
            const channel = interaction.options.getChannel('channel', true);
            await setConfigValue(client, interaction.guild.id, 'ttsChannelId', channel.id);
            await replyMusicSuccess(interaction, successEmbed(
                'TTS Channel Set',
                `Messages in ${channel} are now read aloud in the voice channel of whoever sends them.`,
            ));
            return;
        }

        await setConfigValue(client, interaction.guild.id, 'ttsChannelId', null);
        await replyMusicSuccess(interaction, successEmbed('TTS Channel Off', 'Messages are no longer read aloud.'));
    },
};
