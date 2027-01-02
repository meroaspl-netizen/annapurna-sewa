/** The day in Nepal, as YYYY-MM-DD. */
export const todayInNepal = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" });

/** False once the last day of a news update has passed. Other notices have no last day. */
export const isCurrent = (notice: { update?: { until: string } }, today = todayInNepal()) => !notice.update || today <= notice.update.until;
