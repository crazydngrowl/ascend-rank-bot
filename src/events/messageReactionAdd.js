import { UserRank } from '../models/UserRank.js';

export const name = 'messageReactionAdd';

export async function execute(reaction, user) {
  if (user.bot) return;

  if (reaction.partial) {
    try {
      await reaction.fetch();
    } catch {
      return;
    }
  }

  const message = reaction.message;
  if (!message.guild) return;

  const gain = Number(process.env.RP_PER_REACTION || 1);

  await UserRank.findOneAndUpdate(
    { guildId: message.guild.id, userId: user.id },
    { $inc: { rp: gain }, $set: { lastActive: new Date() } },
    { upsert: true, new: true }
  );
}