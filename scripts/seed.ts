import { MongoClient, type Document } from "mongodb";
import { readFileSync } from "fs";
import { resolve } from "path";

// https://export-youtube-playlist.vercel.app/

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface YouTubeVideo {
  Title: string;
  Description: string;
  "Thumbnail url": string;
  "Channel name": string;
  "Video url": string;
}

interface RunwayDoc {
  id: string;
  title: string;
  designer: string;
  brand: string;
  year: number | null;
  season: string;
  city: string;
  thumbnail: string;
  youtubeUrl: string;
  description: string;
  galleryImages: string[];
  tags: string[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// ---------------------------------------------------------------------------
// Designer / brand extraction
// ---------------------------------------------------------------------------

// Ordered so more-specific patterns appear before shorter ones.
const KNOWN_DESIGNERS: [RegExp, string][] = [
  [/\balexander\s+mcqueen\b/i, "Alexander McQueen"],
  [/\banatomy.*mcqueen|mcqueen.*anatomy/i, "Alexander McQueen"],
  [
    /\bplato'?s\s+atlantis.*mcqueen|mcqueen.*plato'?s\s+atlantis/i,
    "Alexander McQueen",
  ],
  [/\bchristian\s+dior\b/i, "Christian Dior"],
  [/\bcomme\s+des\s+gar/i, "Comme des Garçons"],
  [/\bhelmut\s+lang\b/i, "Helmut Lang"],
  [/\bjil\s+sander\b/i, "Jil Sander"],
  [/\byohji\s+yamamoto\b/i, "Yohji Yamamoto"],
  [/\bissey\s+miyake\b/i, "Issey Miyake"],
  [/\bjunya\s+watanabe\b/i, "Junya Watanabe"],
  [/\brei\s+kawakubo\b/i, "Rei Kawakubo"],
  [/\bmartin\s+margiela\b/i, "Martin Margiela"],
  [/\bmaison\s+margiela\b/i, "Maison Margiela"],
  [/\bmargiela\b/i, "Margiela"],
  [/\bann\s+demeulemeester\b/i, "Ann Demeulemeester"],
  [/\braf\s+simons\b/i, "Raf Simons"],
  [/\brick\s+owens\b/i, "Rick Owens"],
  [/\bdries\s+van\s+noten\b/i, "Dries Van Noten"],
  [/\bthebe\s+magugu\b/i, "Thebe Magugu"],
  [/\bkenneth\s+ize\b/i, "Kenneth Ize"],
  [/\bkiko\s+kostadinov\b/i, "Kiko Kostadinov"],
  [/\bj\.?\s*w\.?\s*\.?\s*anderson\b/i, "J.W. Anderson"],
  [/\bchristopher\s+john\s+rogers\b/i, "Christopher John Rogers"],
  [/\bcharles\s+jeffrey\s+loverboy\b/i, "Charles Jeffrey Loverboy"],
  [/\bsimone\s+rocha\b/i, "Simone Rocha"],
  [/\bpyer\s+moss\b/i, "Pyer Moss"],
  [/\biris\s+van\s+herpen\b/i, "Iris van Herpen"],
  [/\bnoir\s+kei\s+ninomiya\b/i, "Noir Kei Ninomiya"],
  [/\bguo\s+pei\b/i, "Guo Pei"],
  [/\blaquan\s+smith\b/i, "Laquan Smith"],
  [/\bsandy\s+liang\b/i, "Sandy Liang"],
  [/\bpaloma\s+wool\b/i, "Paloma Wool"],
  [/\bkoch[eé]/i, "Koché"],
  [/\bmowalola\b/i, "Mowalola"],
  [/\bdoublet\b/i, "Doublet"],
  [/\bviktor\s*&\s*rolf|victor\s*&\s*rolf|viktor&rolf/i, "Viktor & Rolf"],
  [/\bjohn\s+galliano\b/i, "John Galliano"],
  [/\bc[e\u00e9\u00e8\u00ea\u00eb]line\b/i, "Celine"],
  [/\bdior\b/i, "Christian Dior"],
  [/\bbalenciaga\b/i, "Balenciaga"],
  [/\bgucci\b/i, "Gucci"],
  [/\bprada\b/i, "Prada"],
  [/\bvalentino\b/i, "Valentino"],
  [/\bloewe\b/i, "Loewe"],
  [/\blouis\s+vuitton\b/i, "Louis Vuitton"],
  [/\bpaco\s+rabanne\b/i, "Paco Rabanne"],
  [/\bschiaparelli\b/i, "Schiaparelli"],
  [/\byves\s+saint\s+laurent\b/i, "Yves Saint Laurent"],
  [/\bsaint\s+laurent\b/i, "Saint Laurent"],
  [/\bvivienne\s+westwood\b/i, "Vivienne Westwood"],
  [/\bmugler\b/i, "Mugler"],
  [/\bfendi\b/i, "Fendi"],
  [/\bthom\s+browne\b/i, "Thom Browne"],
  [/\bdiesel\b/i, "Diesel"],
  [/\bcoperni\b/i, "Coperni"],
  [/\bchanel\b/i, "Chanel"],
];

function extractDesigner(title: string): string {
  // Normalize to NFC so decomposed accented characters (e + combining acute) match precomposed patterns.
  const normalized = title.normalize("NFC");
  for (const [re, name] of KNOWN_DESIGNERS) {
    if (re.test(normalized)) return name;
  }
  return "";
}

// ---------------------------------------------------------------------------
// Year extraction
// ---------------------------------------------------------------------------

function extractYear(title: string): number | null {
  const t = title.toLowerCase();

  // Short season codes with 2-digit year: SS23, FW24, AW23, SS19, FW19, etc.
  const shortCode2 = t.match(/\b(?:ss|fw|aw)(\d{2})\b/);
  if (shortCode2) {
    const n = parseInt(shortCode2[1], 10);
    return n > 50 ? 1900 + n : 2000 + n;
  }

  // Short season codes with 4-digit year: FW2010, SS2019, PFW2010
  const shortCode4 = t.match(/\b(?:ss|fw|aw|pfw)\s*(\d{4})\b/);
  if (shortCode4) return parseInt(shortCode4[1], 10);

  // "Fall 2013 2014" or "Fall 2002 2003" pattern — use first year
  const fallPair = t.match(
    /\b(?:fall|spring|summer|winter|autumn)\s+(\d{4})\s+(\d{4})\b/,
  );
  if (fallPair) return parseInt(fallPair[1], 10);

  // "Fall Winter 2014/15" or "2020/2021" — use first year (supports 2 and 4 digit second year)
  const yearRangeSlash = t.match(/\b(\d{4})\s*\/\s*(\d{2,4})\b/);
  if (yearRangeSlash) return parseInt(yearRangeSlash[1], 10);

  // "FW 19/20" — short year range like 19/20 → 2019
  const shortRangeSlash = t.match(/\b(\d{2})\s*\/\s*(\d{2})\b/);
  if (shortRangeSlash) {
    const n = parseInt(shortRangeSlash[1], 10);
    return n > 50 ? 1900 + n : 2000 + n;
  }

  // "Fall-Winter 2023-24" or "2014-15" or "2012-2013" — use first year
  const yearRangeDash = t.match(/\b(\d{4})\s*-\s*(\d{2,4})\b/);
  if (yearRangeDash) return parseInt(yearRangeDash[1], 10);

  // Standalone 4-digit year: "Spring 1999", "Fall 2007", "2022 Show"
  const standalone = t.match(/\b(19\d{2}|20\d{2})\b/);
  if (standalone) return parseInt(standalone[1], 10);

  // "Summer 20 Collection" (Balenciaga) or "SPRING/SUMMER 22"
  const shortYear = t.match(
    /\b(?:summer|spring|fall|winter|autumn)\s*[\/\-]?\s*(?:summer\s*)?(\d{2})\b/,
  );
  if (shortYear) {
    const n = parseInt(shortYear[1], 10);
    return n > 50 ? 1900 + n : 2000 + n;
  }

  // Standalone 2-digit year at end: "SS23" already handled above, but "RTW SS23" fallback
  const shortYearEnd = t.match(/\b(\d{2})\s*(?:show|collection|full)?\s*$/);
  if (shortYearEnd) {
    const n = parseInt(shortYearEnd[1], 10);
    if (n >= 0 && n <= 99) return n > 50 ? 1900 + n : 2000 + n;
  }

  return null;
}

// ---------------------------------------------------------------------------
// Season extraction
// ---------------------------------------------------------------------------

function extractSeason(title: string): string {
  const t = title.toLowerCase();

  if (/\bhaute\s*couture\b/.test(t)) return "Haute Couture";
  if (/\bartisanal\b/.test(t)) return "Haute Couture";
  if (/\bcruise\b/.test(t) || /\bcroisi[eè]re\b/.test(t)) return "Cruise";
  if (/\bresort\b/.test(t)) return "Resort";
  if (/\bmenswear\b/.test(t) || /\bmen'?s\b/.test(t)) return "Menswear";
  if (/\bwomenswear\b/.test(t) || /\bwomen'?s\b/.test(t)) return "Womenswear";

  // Pre-Fall
  if (/\bpre-?fall\b/.test(t)) return "Pre-Fall";

  // Short codes followed by digits: fw24, aw23, ss19, fw22, etc.
  if (/\b(?:fall|autumn)\s*[\/\-]?\s*winter\b/.test(t)) return "Fall / Winter";
  if (/\b(?:spring|summer)\s*[\/\-]?\s*summer\b/.test(t))
    return "Spring / Summer";
  if (/\bfw\d/.test(t) || /\baw\d/.test(t)) return "Fall / Winter";
  if (/\bss\d/.test(t)) return "Spring / Summer";

  // Slash-separated abbreviations: S/S, A/W, F/W
  if (/\ba\/w\b/.test(t) || /\bf\/w\b/.test(t)) return "Fall / Winter";
  if (/\bs\/s\b/.test(t)) return "Spring / Summer";

  // Full short codes: FW, AW, SS
  if (/\bfw\b/.test(t)) return "Fall / Winter";
  if (/\baw\b/.test(t)) return "Fall / Winter";
  if (/\bss\b/.test(t)) return "Spring / Summer";

  // Full word seasons
  if (/\bfall\b/.test(t)) return "Fall / Winter";
  if (/\bwinter\b/.test(t)) return "Fall / Winter";
  if (/\bautumn\b/.test(t)) return "Fall / Winter";
  if (/\bspring\b/.test(t)) return "Spring / Summer";
  if (/\bsummer\b/.test(t)) return "Spring / Summer";

  // Standalone "couture" without "haute"
  if (/\bcouture\b/.test(t)) return "Haute Couture";

  return "";
}

// ---------------------------------------------------------------------------
// Build runway documents
// ---------------------------------------------------------------------------

function toRunway(video: YouTubeVideo): RunwayDoc {
  const title = video.Title.trim();
  return {
    id: createSlug(title),
    title,
    designer: extractDesigner(title),
    brand: extractDesigner(title),
    year: extractYear(title),
    season: extractSeason(title),
    city: "",
    thumbnail: video["Thumbnail url"],
    youtubeUrl: video["Video url"],
    description: "",
    galleryImages: [],
    tags: [],
  };
}

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

async function main() {
  const raw = readFileSync(
    resolve(__dirname, "..", "colecciones.json"),
    "utf-8",
  );
  const videos: YouTubeVideo[] = JSON.parse(raw);

  console.log(`Read ${videos.length} videos from colecciones.json`);

  // Deduplicate by video URL
  const seen = new Set<string>();
  const unique = videos.filter((v) => {
    if (seen.has(v["Video url"])) return false;
    seen.add(v["Video url"]);
    return true;
  });

  if (unique.length < videos.length) {
    console.log(`Removed ${videos.length - unique.length} duplicate(s)`);
  }

  const runways = unique.map(toRunway);

  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/fashion";
  if (!uri) throw new Error("Missing MONGODB_URI environment variable");

  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("fashion");
    const collection = db.collection("runways");

    await collection.deleteMany({});
    console.log("Cleared runways collection");

    const result = await collection.insertMany(runways as Document[]);
    console.log(`Inserted ${result.insertedCount} runway documents`);

    console.log("Seed complete");
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
