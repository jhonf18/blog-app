// Formats an ISO date as "Mar 22, 2025" (medium) or "Saturday, March 22, 2025" (full).
// Returns an empty string if the date is missing or invalid
export const formatDate = (
  isoDate?: string,
  dateStyle: "medium" | "full" = "medium"
): string => {
  if (!isoDate) return "";

  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-US", { dateStyle }).format(date);
};
