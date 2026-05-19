export function getRankIcon(rp) {
  if (rp >= 6000) return '🟢';
  if (rp >= 4000) return '🟢';
  if (rp >= 2500) return '🔷';
  if (rp >= 1500) return '💠';
  if (rp >= 800) return '🔰';
  return '🔻';
}

export function getDisplayName(member) {
  return member?.displayName || member?.user?.username || 'Unbekannt';
}
