import { EmbedBuilder } from 'discord.js';
import { getRankIcon } from './rank.js';

export function profileEmbed(user, member, data, extraLine = null) {
  const embed = new EmbedBuilder()
    .setAuthor({ name: user.username, iconURL: user.displayAvatarURL() })
    .setColor(0xb7375d)
    .setDescription([
      `👤 **Benutzer:** ${user}`,
      `📊 **Gesamt RP:** ${data.rp.toLocaleString('de-DE')} RP`,
      extraLine,
      `📋 **Kanal:** ${member.voice.channel ? member.voice.channel.toString() : '❌'}`
    ].filter(Boolean).join('\n'))
    .setFooter({ text: 'ASCEND' })
    .setTimestamp();

  return embed;
}

export function leaderboardEmbed(guild, users, members, season = 'S4 - Void 🌕') {
  const lines = users.map((u, i) => {
    const member = members.get(u.userId);
    const name = member ? member.displayName : `User ${u.userId}`;
    return `**${i + 1}.** ${getRankIcon(u.rp)} <@${u.userId}> | ${name} - **${u.rp.toLocaleString('de-DE')} RP**`;
  });

  return new EmbedBuilder()
    .setColor(0xb7375d)
    .setTitle('RP - Server-Rangliste (Ränge)')
    .setDescription(`**Angezeigte Saison:** ${season}\n\n${lines.join('\n') || 'Noch keine Daten.'}`)
    .setFooter({ text: 'ASCEND' })
    .setTimestamp();
}
