import { UserRank } from '../models/UserRank.js';

export const name = 'voiceStateUpdate';

export async function execute(oldState, newState) {
  const userId = newState.id;
  const guildId = newState.guild.id;
  if (newState.member.user.bot) return;

  if (!oldState.channelId && newState.channelId) {
    await UserRank.findOneAndUpdate(
      { guildId, userId },
      { $set: { voiceJoinedAt: new Date(), lastActive: new Date() } },
      { upsert: true }
    );
  }

  if (oldState.channelId && !newState.channelId) {
    const data = await UserRank.findOne({ guildId, userId });
    if (!data?.voiceJoinedAt) return;
    const minutes = Math.max(1, Math.floor((Date.now() - data.voiceJoinedAt.getTime()) / 60000));
    const gain = minutes * Number(process.env.RP_PER_VOICE_MINUTE || 5);
    data.rp += gain;
    data.voiceMinutes += minutes;
    data.voiceJoinedAt = null;
    data.lastActive = new Date();
    await data.save();
  }
}
