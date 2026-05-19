import { SlashCommandBuilder } from 'discord.js';
import { UserRank } from '../models/UserRank.js';
import { leaderboardEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
  .setName('leaderboard')
  .setDescription('Zeigt die RP-Rangliste');

export async function execute(interaction) {
  await interaction.deferReply();
  const users = await UserRank.find({ guildId: interaction.guild.id }).sort({ rp: -1 }).limit(20);
  const members = new Map();
  for (const u of users) {
    try { members.set(u.userId, await interaction.guild.members.fetch(u.userId)); } catch {}
  }
  await interaction.editReply({ embeds: [leaderboardEmbed(interaction.guild, users, members)] });
}
