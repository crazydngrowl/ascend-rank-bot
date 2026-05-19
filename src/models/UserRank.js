import mongoose from 'mongoose';

const userRankSchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  userId: { type: String, required: true },
  rp: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastDaily: { type: Date, default: null },
  lastActive: { type: Date, default: Date.now },
  voiceJoinedAt: { type: Date, default: null },
  voiceMinutes: { type: Number, default: 0 },
  inactivityPenalties: { type: Number, default: 0 }
}, { timestamps: true });

userRankSchema.index({ guildId: 1, userId: 1 }, { unique: true });

export const UserRank = mongoose.model('UserRank', userRankSchema);
