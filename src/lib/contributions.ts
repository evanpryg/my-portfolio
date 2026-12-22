/**
 * Evan's public GitHub contribution calendar.
 *
 * GitHub's REST API does not expose the calendar, and the GraphQL one needs a
 * token, so this reads the same public HTML fragment the profile page uses and
 * parses the day cells out of it. Revalidated every six hours, and it returns
 * null rather than throwing if GitHub is slow or changes the markup — the
 * section then simply does not render.
 */
export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
}

export interface Contributions {
  days: ContributionDay[];
  total: number;
  from: string;
  to: string;
}

const SOURCE = "https://github.com/users/evanpryg/contributions";

function attr(tag: string, name: string): string | null {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`));
  return m ? m[1]! : null;
}

export async function getContributions(): Promise<Contributions | null> {
  let html: string;
  try {
    const res = await fetch(SOURCE, {
      headers: { "User-Agent": "portfolio-site", Accept: "text/html" },
      next: { revalidate: 21_600 },
    });
    if (!res.ok) return null;
    html = await res.text();
  } catch {
    return null;
  }

  // Each tooltip carries the count for one cell id: "6 contributions on …".
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*for="(contribution-day-component-[^"]+)"[^>]*>([^<]*)/g)) {
    const n = /^(\d[\d,]*)/.exec(m[2]!.trim());
    counts.set(m[1]!, n ? Number(n[1]!.replace(/,/g, "")) : 0);
  }

  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const tag = m[0];
    const date = attr(tag, "data-date");
    const level = attr(tag, "data-level");
    const id = attr(tag, "id");
    if (!date || level === null) continue;
    days.push({
      date,
      level: Math.min(4, Math.max(0, Number(level))) as ContributionDay["level"],
      count: (id && counts.get(id)) || 0,
    });
  }

  if (days.length < 300) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  return {
    days,
    total: days.reduce((sum, d) => sum + d.count, 0),
    from: days[0]!.date,
    to: days[days.length - 1]!.date,
  };
}
