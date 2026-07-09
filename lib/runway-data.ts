export type Runway = {
  id: string
  title: string
  designer: string
  brand: string
  year: number
  season: string
  city: string
  thumbnail: string
  youtubeUrl: string
  description: string
  galleryImages: string[]
  tags: string[]
}

// A shared pool used to compose editorial galleries for each show.
const POOL = [
  '/runway/mcqueen-fw1999.png',
  '/runway/prada-fw1996.png',
  '/runway/yohji-ss2003.png',
  '/runway/helmut-lang-fw1998.png',
  '/runway/jil-sander-ss2002.png',
  '/runway/paloma-wool-ss23.png',
  '/runway/margiela-ss1998.png',
  '/runway/cdg-fw1997.png',
  '/runway/ann-demeulemeester-fw1996.png',
  '/runway/raf-simons-fw2001.png',
  '/runway/rick-owens-ss2016.png',
  '/runway/issey-miyake-ss1999.png',
  '/runway/balenciaga-fw2007.png',
  '/runway/dries-van-noten-ss2005.png',
  '/runway/lang-fw1999.png',
]

// Build a gallery of `count` looks led by the show's own thumbnail.
function gallery(thumbnail: string, count = 6): string[] {
  const start = POOL.indexOf(thumbnail)
  const looks: string[] = [thumbnail]
  let i = 1
  while (looks.length < count) {
    looks.push(POOL[(start + i) % POOL.length])
    i++
  }
  return looks
}

export const RUNWAYS: Runway[] = [
  {
    id: 'mcqueen-fw1999',
    title: 'Alexander McQueen FW 1999',
    designer: 'Alexander McQueen',
    brand: 'Alexander McQueen',
    year: 1999,
    season: 'Fall / Winter',
    city: 'London',
    thumbnail: '/runway/mcqueen-fw1999.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=alexander+mcqueen+fw+1999+runway',
    description:
      'A darkly theatrical collection that fused razor-sharp tailoring with a sense of romantic menace. McQueen turned the runway into a stage, where silhouettes moved between fragility and armour.',
    galleryImages: gallery('/runway/mcqueen-fw1999.png'),
    tags: ['Dark', 'Avant-garde', 'Tailoring', 'Romantic'],
  },
  {
    id: 'prada-fw1996',
    title: 'Prada FW 1996',
    designer: 'Miuccia Prada',
    brand: 'Prada',
    year: 1996,
    season: 'Fall / Winter',
    city: 'Milan',
    thumbnail: '/runway/prada-fw1996.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=prada+fw+1996+runway',
    description:
      'The collection that defined "ugly chic" — muted palettes, restrained lines and an intellectual coolness that rewrote the language of minimalism for a generation.',
    galleryImages: gallery('/runway/prada-fw1996.png'),
    tags: ['Minimalism', 'Tailoring'],
  },
  {
    id: 'yohji-ss2003',
    title: 'Yohji Yamamoto SS 2003',
    designer: 'Yohji Yamamoto',
    brand: 'Yohji Yamamoto',
    year: 2003,
    season: 'Spring / Summer',
    city: 'Paris',
    thumbnail: '/runway/yohji-ss2003.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=yohji+yamamoto+ss+2003+runway',
    description:
      'Sculptural volumes in deep black, draped with the poetry that defines Yamamoto. A meditation on absence, shadow and the space between fabric and body.',
    galleryImages: gallery('/runway/yohji-ss2003.png'),
    tags: ['Japanese', 'Avant-garde', 'Dark'],
  },
  {
    id: 'helmut-lang-fw1998',
    title: 'Helmut Lang FW 1998',
    designer: 'Helmut Lang',
    brand: 'Helmut Lang',
    year: 1998,
    season: 'Fall / Winter',
    city: 'New York',
    thumbnail: '/runway/helmut-lang-fw1998.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=helmut+lang+fw+1998+runway',
    description:
      'The essence of late-90s minimalism: austere, modern and quietly radical. Lang stripped clothing to its structure, letting proportion and material do the talking.',
    galleryImages: gallery('/runway/helmut-lang-fw1998.png'),
    tags: ['Minimalism', 'Tailoring'],
  },
  {
    id: 'jil-sander-ss2002',
    title: 'Jil Sander SS 2002',
    designer: 'Jil Sander',
    brand: 'Jil Sander',
    year: 2002,
    season: 'Spring / Summer',
    city: 'Milan',
    thumbnail: '/runway/jil-sander-ss2002.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=jil+sander+ss+2002+runway',
    description:
      'Purity as a discipline. Immaculate tailoring in ivory and grey, where every seam is considered and nothing is superfluous. Minimalism at its most serene.',
    galleryImages: gallery('/runway/jil-sander-ss2002.png'),
    tags: ['Minimalism', 'Tailoring'],
  },
  {
    id: 'paloma-wool-ss23',
    title: 'Paloma Wool SS23 Show',
    designer: 'Paloma Lanna',
    brand: 'Paloma Wool',
    year: 2023,
    season: 'Spring / Summer',
    city: 'Barcelona',
    thumbnail: '/runway/paloma-wool-ss23.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=paloma+wool+ss23+show',
    description:
      'A contemporary, art-led presentation that blurs the line between fashion and object. Warm tones, playful proportions and a distinctly modern romance.',
    galleryImages: gallery('/runway/paloma-wool-ss23.png'),
    tags: ['Romantic', 'Minimalism'],
  },
  {
    id: 'margiela-ss1998',
    title: 'Maison Margiela SS 1998',
    designer: 'Martin Margiela',
    brand: 'Maison Margiela',
    year: 1998,
    season: 'Spring / Summer',
    city: 'Paris',
    thumbnail: '/runway/margiela-ss1998.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=martin+margiela+ss+1998+runway',
    description:
      'Deconstruction as philosophy. Exposed seams, raw hems and garments that reveal their own making. Margiela questioned everything a runway show was supposed to be.',
    galleryImages: gallery('/runway/margiela-ss1998.png'),
    tags: ['Avant-garde', 'Belgian', 'Minimalism'],
  },
  {
    id: 'cdg-fw1997',
    title: 'Comme des Garçons FW 1997',
    designer: 'Rei Kawakubo',
    brand: 'Comme des Garçons',
    year: 1997,
    season: 'Fall / Winter',
    city: 'Paris',
    thumbnail: '/runway/cdg-fw1997.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=comme+des+garcons+fw+1997+runway',
    description:
      'The legendary "Body Meets Dress" collection. Kawakubo padded and reshaped the human form, turning the body itself into a question. Conceptual fashion at its boldest.',
    galleryImages: gallery('/runway/cdg-fw1997.png'),
    tags: ['Japanese', 'Avant-garde'],
  },
  {
    id: 'ann-demeulemeester-fw1996',
    title: 'Ann Demeulemeester FW 1996',
    designer: 'Ann Demeulemeester',
    brand: 'Ann Demeulemeester',
    year: 1996,
    season: 'Fall / Winter',
    city: 'Paris',
    thumbnail: '/runway/ann-demeulemeester-fw1996.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=ann+demeulemeester+fw+1996+runway',
    description:
      'Dark romance in its purest form. Fluid black tailoring, poetic layering and a gothic sensibility that became the signature of Belgian avant-garde.',
    galleryImages: gallery('/runway/ann-demeulemeester-fw1996.png'),
    tags: ['Belgian', 'Dark', 'Romantic', 'Tailoring'],
  },
  {
    id: 'raf-simons-fw2001',
    title: 'Raf Simons FW 2001',
    designer: 'Raf Simons',
    brand: 'Raf Simons',
    year: 2001,
    season: 'Fall / Winter',
    city: 'Paris',
    thumbnail: '/runway/raf-simons-fw2001.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=raf+simons+fw+2001+runway',
    description:
      'Sharp, youthful and precise. Simons brought a new modern minimalism to menswear, defining silhouettes that still echo across fashion two decades later.',
    galleryImages: gallery('/runway/raf-simons-fw2001.png'),
    tags: ['Belgian', 'Minimalism', 'Tailoring'],
  },
  {
    id: 'rick-owens-ss2016',
    title: 'Rick Owens SS 2016',
    designer: 'Rick Owens',
    brand: 'Rick Owens',
    year: 2016,
    season: 'Spring / Summer',
    city: 'Paris',
    thumbnail: '/runway/rick-owens-ss2016.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=rick+owens+ss+2016+runway',
    description:
      'Monastic, brutal and beautiful. Draped charcoal forms and an almost architectural darkness. Owens turns the runway into a ritual of shadow and structure.',
    galleryImages: gallery('/runway/rick-owens-ss2016.png'),
    tags: ['Dark', 'Avant-garde'],
  },
  {
    id: 'issey-miyake-ss1999',
    title: 'Issey Miyake SS 1999',
    designer: 'Issey Miyake',
    brand: 'Issey Miyake',
    year: 1999,
    season: 'Spring / Summer',
    city: 'Paris',
    thumbnail: '/runway/issey-miyake-ss1999.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=issey+miyake+ss+1999+runway',
    description:
      'Innovation through material. Miyake pleats and folds fabric into geometry, creating garments that are as much engineering as they are couture.',
    galleryImages: gallery('/runway/issey-miyake-ss1999.png'),
    tags: ['Japanese', 'Futuristic', 'Avant-garde'],
  },
  {
    id: 'balenciaga-fw2007',
    title: 'Balenciaga FW 2007',
    designer: 'Nicolas Ghesquière',
    brand: 'Balenciaga',
    year: 2007,
    season: 'Fall / Winter',
    city: 'Paris',
    thumbnail: '/runway/balenciaga-fw2007.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=balenciaga+fw+2007+ghesquiere+runway',
    description:
      'Ghesquière at his most futuristic. Architectural silhouettes and a sci-fi sharpness that pushed Balenciaga into a new, forward-facing era.',
    galleryImages: gallery('/runway/balenciaga-fw2007.png'),
    tags: ['Futuristic', 'Tailoring'],
  },
  {
    id: 'dries-van-noten-ss2005',
    title: 'Dries Van Noten SS 2005',
    designer: 'Dries Van Noten',
    brand: 'Dries Van Noten',
    year: 2005,
    season: 'Spring / Summer',
    city: 'Paris',
    thumbnail: '/runway/dries-van-noten-ss2005.png',
    youtubeUrl: 'https://www.youtube.com/results?search_query=dries+van+noten+ss+2005+runway',
    description:
      'Romantic maximalism handled with restraint. Layered textiles and painterly tones from the Belgian master of colour and print.',
    galleryImages: gallery('/runway/dries-van-noten-ss2005.png'),
    tags: ['Belgian', 'Romantic'],
  },
]

export const DISCOVER_QUERIES = [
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
  "Paris Fashion Week 1998",
  "Runway shows that changed fashion",
  "The 90s minimal movement",
  "Milan in the early 2000s",
  "London fashion from the 90s",
  "90s Italian fashion",
  "Sculptural silhouettes",
  "Oversized proportions",
  "Sharp tailoring",
  "Draped fabric",
  "Raw construction",
  "Layered textiles",
  "Military tailoring",
  "Strong shoulders",
  "Architectural fashion",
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

// Map loose natural-language terms to structured tags/keywords.
const KEYWORD_MAP: Record<string, string[]> = {
  gothic: ['dark', 'romantic'],
  dark: ['dark'],
  romantic: ['romantic'],
  minimalism: ['minimalism'],
  minimal: ['minimalism'],
  minimalist: ['minimalism'],
  avantgarde: ['avant-garde'],
  experimental: ['avant-garde', 'futuristic'],
  japanese: ['japanese'],
  belgian: ['belgian'],
  belgium: ['belgian'],
  futuristic: ['futuristic'],
  future: ['futuristic'],
  couture: ['romantic', 'avant-garde'],
  tailoring: ['tailoring'],
  silhouettes: ['avant-garde', 'tailoring'],
  essentials: ['minimalism'],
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

export function searchRunways(query: string): Runway[] {
  const q = query.toLowerCase().trim()
  if (!q) return []

  const normalized = q.replace(/[^a-z0-9\s]/g, ' ')
  const words = normalized.split(/\s+/).filter(Boolean)
  const decade = decadeFromQuery(q)

  // Collect target tags from mapped keywords.
  const targetTags = new Set<string>()
  for (const w of words) {
    const mapped = KEYWORD_MAP[w]
    if (mapped) mapped.forEach((t) => targetTags.add(t))
  }

  const scored = RUNWAYS.map((r) => {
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
