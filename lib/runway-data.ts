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

export const SEARCH_SUGGESTIONS = [
  'gothic runway from the 90s',
  'minimalism 2000s',
  'romantic silhouettes',
  'early McQueen',
  'Japanese designers',
  'Belgian fashion',
  'futuristic runway',
  'couture',
  'avant-garde',
]

export const SURPRISE_QUERIES = [
  'Avant-garde tailoring from the late 90s',
  'Belgian minimalism',
  'Romantic couture',
  'Japanese designers before 2010',
  'Dark runway collections',
  'Futuristic fashion from the 2000s',
  'Early Alexander McQueen',
  'Helmut Lang essentials',
  'Martin Margiela archive',
  'Experimental silhouettes',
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

// A short editorial interpretation of the query, curator-style.
export function curatorNote(query: string): string {
  const q = query.toLowerCase()
  const moods: string[] = []
  if (/dark|gothic/.test(q)) moods.push('dark, theatrical silhouettes')
  if (/romantic/.test(q)) moods.push('a romantic sensibility')
  if (/minimal/.test(q)) moods.push('restrained, essential minimalism')
  if (/avant|experimental/.test(q)) moods.push('avant-garde experimentation')
  if (/japanese/.test(q)) moods.push('Japanese design philosophy')
  if (/belgian|belgium/.test(q)) moods.push('the Belgian avant-garde')
  if (/futuristic|future/.test(q)) moods.push('a futuristic, architectural edge')
  if (/tailor/.test(q)) moods.push('precise tailoring')

  const era = /90s|1990s/.test(q)
    ? ' with late-90s influences'
    : /2000s/.test(q)
      ? ' rooted in the 2000s'
      : ''

  const interest =
    moods.length > 0 ? moods.slice(0, 3).join(', ') : 'a distinct, considered aesthetic'

  return `I interpreted your search as an interest in ${interest}${era}. I searched through the archive and selected the runway shows that best capture that mood.`
}
