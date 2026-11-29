import fs from "fs";
import path from "path";
import { markdownToHtml } from "./devlog";

const DAILY_DIR = path.join(process.cwd(), "content", "daily");

export type DailyEntry = {
  slug: string;
  date: string;
  title: string;
  html: string;
};

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (key) meta[key] = value;
  }
  return { meta, body: match[2].trim() };
}

function readEntry(fileName: string): DailyEntry {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(DAILY_DIR, fileName), "utf8");
  const { meta, body } = parseFrontmatter(raw);
  return {
    slug,
    date: meta.date ?? "",
    title: meta.title ?? slug,
    html: markdownToHtml(body),
  };
}

/** 新しい順に全件返す。トップページの「日々の記録」用。 */
export function getAllDailyEntries(): DailyEntry[] {
  if (!fs.existsSync(DAILY_DIR)) return [];
  return fs
    .readdirSync(DAILY_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readEntry)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.slug.localeCompare(a.slug)));
}
