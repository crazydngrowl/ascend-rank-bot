import { UserRank } from '../models/UserRank.js';

export const name = 'messageCreate';

export async function execute(message) {
  if (message.author.bot || !message.guild) return;

  const gain = Number(process.env.RP_PER_MESSAGE || 1);
  await UserRank.findOneAndUpdate(
    { guildId: message.guild.id, userId: message.author.id },
    { $inc: { rp: gain }, $set: { lastActive: new Date() } },
    { upsert: true, new: true }
  );
}
