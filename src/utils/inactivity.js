import { UserRank } from '../models/UserRank.js';

export function startInactivityJob(client) {
  setInterval(async () => {
    const days = Number(process.env.INACTIVITY_DAYS || 7);
    const penalty = Number(process.env.INACTIVITY_PENALTY || 445);
    const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const inactive = await UserRank.find({ lastActive: { $lt: cutoff }, rp: { $gt: 0 } }).limit(100);
    for (const user of inactive) {
      user.rp = Math.max(0, user.rp - penalty);
      user.inactivityPenalties += 1;
      user.lastActive = new Date();
      await user.save();
    }
  }, 60 * 60 * 1000);
}
