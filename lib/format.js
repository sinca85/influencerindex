export function formatFollowers(value = 0) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}K`;
  return String(value);
}

export function avatarSize(followers = 0) {
  const min = 48;
  const max = 150;
  const normalized = Math.min(Math.log10(Math.max(followers, 100)) / 5, 1);
  return Math.round(min + normalized * (max - min));
}
