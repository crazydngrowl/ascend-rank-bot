import { SlashCommandBuilder } from 'discord.js';
import { UserRank } from '../models/UserRank.js';
import { profileEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
  .setName('rank')
  .setDescription('Zeigt dein RP-Profil')
  .addUserOption(o => o.setName('user').setDescription('Benutzer auswählen'));

export async function execute(interaction) {
  const user = interaction.options.getUser('user') || interaction.user;
  const member = await interaction.guild.members.fetch(user.id);
  const data = await UserRank.findOneAndUpdate(
    { guildId: interaction.guild.id, userId: user.id },
    { $setOnInsert: { rp: 0 } },
    { upsert: true, new: true }
  );

  await interaction.reply({ embeds: [profileEmbed(user, member, data)] });
}
