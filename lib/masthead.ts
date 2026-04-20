const DEFAULT_TZ = "America/Chicago";

/**
 * Masthead issue label as MM.DD (zero-padded), e.g. "04.19".
 * When `timeZone` is omitted, uses the runtime default (local in the browser).
 */
export function formatEditionDate(
  d: Date,
  options?: { timeZone?: string }
): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    ...(options?.timeZone ? { timeZone: options.timeZone } : {}),
  }).formatToParts(d);
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${month}.${day}`;
}

/** Server / OG: align with masthead location (Minneapolis). */
export function formatEditionDateForOg(d: Date): string {
  return formatEditionDate(d, { timeZone: DEFAULT_TZ });
}
