// Adds or replaces the clap of a user with the one returned by the server
export const mergeClap = <T extends { id: string; totalClaps: number }>(
  claps: T[],
  saved: T
): T[] => {
  const current = claps.find((clap) => clap.id === saved.id);
  if (!current) return [...claps, saved];

  // Claps only increase, so an older response never lowers the total
  const totalClaps = Math.max(current.totalClaps, saved.totalClaps);
  return claps.map((clap) =>
    clap.id === saved.id ? { ...saved, totalClaps } : clap
  );
};
