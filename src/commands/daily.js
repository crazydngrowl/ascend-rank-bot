import { SlashCommandBuilder } from 'discord.js';
import { UserRank } from '../models/UserRank.js';
import { profileEmbed } from '../utils/embeds.js';

function isSameDay(a, b) {
  return a && a.toDateString() === b.toDateString();
}

function wasYesterday(date) {
  if (!date) return false;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return date.toDateString() === y.toDateString();
}

export const data = new SlashCommandBuilder()
  .setName('daily')
  .setDescription('Hole deine tägliche Streak-Belohnung');

export async function execute(interaction) {
  const reward = Number(process.env.RP_PER_DAILY || 15);
  const now = new Date();
  const data = await UserRank.findOneAndUpdate(
    { guildId: interaction.guild.id, userId: interaction.user.id },
    { $setOnInsert: { rp: 0 } },
    { upsert: true, new: true }
  );

  if (isSameDay(data.lastDaily, now)) {
    return interaction.reply({ content: 'Du hast deine Daily-Belohnung heute schon abgeholt.', ephemeral: true });
  }

  data.streak = wasYesterday(data.lastDaily) ? data.streak + 1 : 1;
  data.lastDaily = now;
  data.lastActive = now;
  data.rp += reward;
  await data.save();

  const member = await interaction.guild.members.fetch(interaction.user.id);
  await interaction.reply({
    content: `Weiter so ${interaction.user} 🔥! Deine Serie beträgt jetzt **${data.streak} Tage**. Du hast **${reward} RP** erhalten.`,
    embeds: [profileEmbed(interaction.user, member, data, `🔥 **Streak:** +${reward} RP`)]
  });
}
