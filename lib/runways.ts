import clientPromise from "./mongodb"
import type { Runway } from "./types"
import type { Document } from "mongodb"

const DB_NAME = "fashion"
const COLLECTION_NAME = "runways"

async function getCollection() {
  const client = await clientPromise
  return client.db(DB_NAME).collection(COLLECTION_NAME)
}

function toRunway(doc: Document): Runway {
  return { ...doc, _id: String(doc._id) } as Runway
}

export async function getRunways(): Promise<Runway[]> {
  const col = await getCollection()
  const docs = await col.find({}).sort({ year: -1 }).toArray()
  return docs.map(toRunway)
}

export async function getRunwayById(id: string): Promise<Runway | null> {
  const col = await getCollection()
  const doc = await col.findOne({ id })
  return doc ? toRunway(doc) : null
}

export async function getFeaturedRunways(): Promise<Runway[]> {
  const col = await getCollection()
  const docs = await col.find({}).sort({ year: -1 }).limit(12).toArray()
  return docs.map(toRunway)
}

const KEYWORD_MAP: Record<string, string[]> = {
  gothic: ["dark", "romantic"],
  dark: ["dark"],
  romantic: ["romantic"],
  minimalism: ["minimalism"],
  minimal: ["minimalism"],
  minimalist: ["minimalism"],
  avantgarde: ["avant-garde"],
  experimental: ["avant-garde", "futuristic"],
  japanese: ["japanese"],
  belgian: ["belgian"],
  belgium: ["belgian"],
  futuristic: ["futuristic"],
  future: ["futuristic"],
  couture: ["romantic", "avant-garde"],
  tailoring: ["tailoring"],
  silhouettes: ["avant-garde", "tailoring"],
  essentials: ["minimalism"],
}

function decadeFromQuery(q: string): [number, number] | null {
  if (/\b(90s|1990s|nineties)\b/.test(q)) return [1990, 1999]
  if (/\b(2000s|noughties)\b/.test(q)) return [2000, 2009]
  if (/\b(2010s)\b/.test(q)) return [2010, 2019]
  if (/late\s*90s|late\s*1990s/.test(q)) return [1996, 1999]
  if (/early\s*2000s/.test(q)) return [2000, 2004]
  if (/before\s*2010/.test(q)) return [1900, 2009]
  return null
}

export async function searchRunways(query: string): Promise<Runway[]> {
  const q = query.toLowerCase().trim()
  if (!q) return []

  const all = await getRunways()

  const normalized = q.replace(/[^a-z0-9\s]/g, " ")
  const words = normalized.split(/\s+/).filter(Boolean)
  const decade = decadeFromQuery(q)

  const targetTags = new Set<string>()
  for (const w of words) {
    const mapped = KEYWORD_MAP[w]
    if (mapped) mapped.forEach((t) => targetTags.add(t))
  }

  const scored = all.map((r) => {
    let score = 0
    const hay = `${r.title} ${r.designer} ${r.brand}`.toLowerCase()
    const tagsLower = r.tags.map((t) => t.toLowerCase())

    for (const w of words) {
      if (w.length < 3) continue
      if (hay.includes(w)) score += 4
      if (tagsLower.some((t) => t.includes(w))) score += 3
    }
    for (const t of targetTags) {
      if (tagsLower.includes(t)) score += 3
    }
    if (decade) {
      if (r.year >= decade[0] && r.year <= decade[1]) score += 3
      else score -= 1
    }
    return { r, score }
  })

  const matches = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.r)

  return matches.slice(0, 3)
}

function detectDesigners(q: string): string[] {
  const designers: [RegExp, string][] = [
    [/\bmcqueen|alexander\s+mcqueen\b/, "Alexander McQueen"],
    [/\bmargiela|marty\s*margiela|martin\s+margiela\b/, "Martin Margiela"],
    [/\bhelmut\s+lang\b/, "Helmut Lang"],
    [/\bjil\s+sander\b/, "Jil Sander"],
    [/\byohji|yamamoto\b/, "Yohji Yamamoto"],
    [/\bkawakubo|comme\s+des|cdg\b/, "Rei Kawakubo"],
    [/\bmiyake|issey\b/, "Issey Miyake"],
    [/\bprada\b/, "Prada"],
    [/\bann\s+demeulemeester\b/, "Ann Demeulemeester"],
    [/\braf\s+simons\b/, "Raf Simons"],
    [/\brick\s+owens\b/, "Rick Owens"],
    [/\bdries|van\s+noten\b/, "Dries Van Noten"],
    [/\bbalenciaga\b/, "Balenciaga"],
  ]
  return designers
    .filter(([re]) => re.test(q))
    .map(([, name]) => name)
}

function detectDecade(q: string): string | null {
  if (/late\s*90s|late\s*1990s/.test(q)) return "late 90s"
  if (/early\s*90s|early\s*1990s/.test(q)) return "early 90s"
  if (/\b90s\b|1990s/.test(q)) return "the 90s"
  if (/early\s*2000s/.test(q)) return "the early 2000s"
  if (/2000s/.test(q)) return "the 2000s"
  if (/2010s/.test(q)) return "the 2010s"
  return null
}

function detectMoods(q: string): string[] {
  const moodMap: [RegExp, string][] = [
    [/\b(dark|gothic)\b/, "dark romanticism"],
    [/\bromantic\b/, "romantic couture"],
    [/\b(minimal|minimalist)\b/, "minimalist tailoring"],
    [/\b(avant|experimental)\b/, "avant-garde experimentation"],
    [/\bjapanese\b/, "Japanese deconstruction"],
    [/\b(belgian|belgium)\b/, "Belgian avant-garde"],
    [/\b(futuristic|future)\b/, "futuristic silhouettes"],
    [/\b(tailor)\b/, "sharp tailoring"],
    [/\bmilitary\b/, "military tailoring"],
    [/\boversized\b/, "oversized silhouettes"],
    [/\bcouture\b/, "haute couture"],
    [/\bmenswear\b/, "experimental menswear"],
    [/\barchitecture|architectural\b/, "architectural fashion"],
    [/\bluxury\b/, "quiet luxury"],
    [/\bparis\b/, "Parisian fashion"],
    [/\bmilan\b/, "Italian fashion"],
    [/\blondon\b/, "London fashion"],
    [/\brunway\b/, "runway craftsmanship"],
    [/\bcollection\b/, "collection curation"],
    [/\bstrong\s*shoulders\b/, "power tailoring"],
    [/\blayer\b/, "textural layering"],
    [/\bdraped?\b/, "draped silhouettes"],
    [/\bdeconstruc\b/, "deconstruction"],
    [/\bsculptural\b/, "sculptural forms"],
    [/\braw\b/, "raw construction"],
    [/\bfabric|material\b/, "material innovation"],
  ]
  return moodMap
    .filter(([re]) => re.test(q))
    .map(([, mood]) => mood)
}

function detectEra(q: string): string {
  const decade = detectDecade(q)
  if (decade) return ` from ${decade}`
  return ""
}

function pickNouns(moods: string[]): string {
  if (moods.length === 0) return "a distinct aesthetic"
  if (moods.length === 1) return moods[0]
  return moods.slice(0, 2).join(" and ")
}

export function curatorNote(
  query: string,
  results: { designer: string; brand: string; year: number; title: string }[] = []
): string {
  const q = query.toLowerCase()
  const designers = detectDesigners(q)
  const moods = detectMoods(q)
  const era = detectEra(q)

  const matchedDesigners = [...new Set(results.map((r) => r.designer))]
  const matchedYears = [...new Set(results.map((r) => r.year))].sort()
  const decadeLabel =
    matchedYears.length >= 2
      ? (() => {
          const earliest = matchedYears[0]
          const latest = matchedYears[matchedYears.length - 1]
          const decadeStart = Math.floor(earliest / 10) * 10
          const decadeEnd = Math.floor(latest / 10) * 10
          return decadeStart === decadeEnd
            ? `the ${decadeStart}s`
            : `${decadeStart}s and ${decadeEnd}s`
        })()
      : matchedYears.length === 1
        ? `${matchedYears[0]}`
        : null

  const who = designers.length > 0 ? designers.join(" and ") : matchedDesigners.length > 0 ? matchedDesigners.join(" and ") : null
  const what = pickNouns(moods)

  const parts: string[] = []

  if (who) {
    parts.push(`You seem drawn to ${who}'s work`)
  } else {
    parts.push(`Your search suggests an interest in ${what}${era}`)
  }

  if (who && moods.length > 0) {
    parts.push(`particularly ${what}`)
  }

  if (decadeLabel) {
    parts.push(`across ${decadeLabel}`)
  }

  let opening: string
  if (parts.length === 1) {
    opening = `${parts[0]}.`
  } else if (parts.length === 2) {
    opening = `${parts[0]}, ${parts[1]}.`
  } else {
    opening = `${parts[0]}, ${parts[1]}, across ${parts[2]}.`
  }

  const tailoringMention = moods.some((m) => /tailoring|silhouette|drap/.test(m))
    ? moods.find((m) => /tailoring/.test(m))
    : null

  if (tailoringMention && who) {
    return `${opening} The archive shows that best represent that vision ${era ? `from ${era.trimStart()} ` : ""}are here for you.`
  }

  return `${opening} I searched the archive and selected the shows that best capture that sensibility.`
}

export const DISCOVER_QUERIES = [
  // Designers
  "Early McQueen",
  "Martin Margiela archive",
  "Helmut Lang essentials",
  "Yohji Yamamoto",
  "Comme des Garçons",
  "Rick Owens",
  "Raf Simons",
  "Issey Miyake",
  "Jil Sander",
  "Ann Demeulemeester",
  "Dries Van Noten",
  "Prada in the 90s",

  // Movements & aesthetics
  "Belgian avant-garde",
  "Japanese deconstruction",
  "Dark romanticism",
  "Minimalist tailoring",
  "Futuristic silhouettes",
  "Avant-garde experimentation",
  "Experimental menswear",
  "Quiet luxury before it was trendy",
  "Power dressing",
  "Deconstructed garments",

  // Decades & events
  "Paris Fashion Week 1998",
  "Runway shows that changed fashion",
  "The 90s minimal movement",
  "Milan in the early 2000s",
  "London fashion from the 90s",
  "90s Italian fashion",

  // Materials & techniques
  "Sculptural silhouettes",
  "Oversized proportions",
  "Sharp tailoring",
  "Draped fabric",
  "Raw construction",
  "Layered textiles",
  "Military tailoring",
  "Strong shoulders",
  "Architectural fashion",

  // Mood & context
  "Gothic runway",
  "Romantic couture",
  "Runway shows inspired by architecture",
  "Collections with dramatic silhouettes",
  "Futuristic collections",
  "Monochromatic runways",
  "The art of a good coat",
  "Runway shows with great casting",
  "Late night runway",
  "Fashion as performance",
  "Clothes as architecture",
  "The power of a black suit",
  "Runway finales that shook the room",
]

export const PLACEHOLDER_QUERIES = [
  "Search for early McQueen...",
  "Search for dark romanticism...",
  "Search for Belgian designers...",
  "Search for 90s Prada...",
  "Search for romantic couture...",
  "Search for Japanese fashion...",
  "Search for Helmut Lang...",
  "Search for minimalist tailoring...",
  "Search for avant-garde collections...",
  "Search for Margiela archive...",
  "Search for futuristic silhouettes...",
  "Search for Paris Fashion Week...",
  "Search for Yohji Yamamoto...",
  "Search for Issey Miyake...",
  "Search for experimental menswear...",
  "Search for power tailoring...",
  "Search for sculptural fashion...",
  "Search for quiet luxury...",
]
