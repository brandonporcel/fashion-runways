import { MongoClient, type Document } from "mongodb";

const POOL = [
  "/runway/mcqueen-fw1999.png",
  "/runway/prada-fw1996.png",
  "/runway/yohji-ss2003.png",
  "/runway/helmut-lang-fw1998.png",
  "/runway/jil-sander-ss2002.png",
  "/runway/paloma-wool-ss23.png",
  "/runway/margiela-ss1998.png",
  "/runway/cdg-fw1997.png",
  "/runway/ann-demeulemeester-fw1996.png",
  "/runway/raf-simons-fw2001.png",
  "/runway/rick-owens-ss2016.png",
  "/runway/issey-miyake-ss1999.png",
  "/runway/balenciaga-fw2007.png",
  "/runway/dries-van-noten-ss2005.png",
  "/runway/lang-fw1999.png",
];

function gallery(thumbnail: string, count = 6): string[] {
  const start = POOL.indexOf(thumbnail);
  const looks: string[] = [thumbnail];
  let i = 1;
  while (looks.length < count) {
    looks.push(POOL[(start + i) % POOL.length]);
    i++;
  }
  return looks;
}

const runways = [
  {
    id: "mcqueen-fw1999",
    title: "Alexander McQueen FW 1999",
    designer: "Alexander McQueen",
    brand: "Alexander McQueen",
    year: 1999,
    season: "Fall / Winter",
    city: "London",
    thumbnail: "/runway/mcqueen-fw1999.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=alexander+mcqueen+fw+1999+runway",
    description:
      "A darkly theatrical collection that fused razor-sharp tailoring with a sense of romantic menace. McQueen turned the runway into a stage, where silhouettes moved between fragility and armour.",
    galleryImages: gallery("/runway/mcqueen-fw1999.png"),
    tags: ["Dark", "Avant-garde", "Tailoring", "Romantic"],
  },
  {
    id: "prada-fw1996",
    title: "Prada FW 1996",
    designer: "Miuccia Prada",
    brand: "Prada",
    year: 1996,
    season: "Fall / Winter",
    city: "Milan",
    thumbnail: "/runway/prada-fw1996.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=prada+fw+1996+runway",
    description:
      'The collection that defined "ugly chic" — muted palettes, restrained lines and an intellectual coolness that rewrote the language of minimalism for a generation.',
    galleryImages: gallery("/runway/prada-fw1996.png"),
    tags: ["Minimalism", "Tailoring"],
  },
  {
    id: "yohji-ss2003",
    title: "Yohji Yamamoto SS 2003",
    designer: "Yohji Yamamoto",
    brand: "Yohji Yamamoto",
    year: 2003,
    season: "Spring / Summer",
    city: "Paris",
    thumbnail: "/runway/yohji-ss2003.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=yohji+yamamoto+ss+2003+runway",
    description:
      "Sculptural volumes in deep black, draped with the poetry that defines Yamamoto. A meditation on absence, shadow and the space between fabric and body.",
    galleryImages: gallery("/runway/yohji-ss2003.png"),
    tags: ["Japanese", "Avant-garde", "Dark"],
  },
  {
    id: "helmut-lang-fw1998",
    title: "Helmut Lang FW 1998",
    designer: "Helmut Lang",
    brand: "Helmut Lang",
    year: 1998,
    season: "Fall / Winter",
    city: "New York",
    thumbnail: "/runway/helmut-lang-fw1998.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=helmut+lang+fw+1998+runway",
    description:
      "The essence of late-90s minimalism: austere, modern and quietly radical. Lang stripped clothing to its structure, letting proportion and material do the talking.",
    galleryImages: gallery("/runway/helmut-lang-fw1998.png"),
    tags: ["Minimalism", "Tailoring"],
  },
  {
    id: "jil-sander-ss2002",
    title: "Jil Sander SS 2002",
    designer: "Jil Sander",
    brand: "Jil Sander",
    year: 2002,
    season: "Spring / Summer",
    city: "Milan",
    thumbnail: "/runway/jil-sander-ss2002.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=jil+sander+ss+2002+runway",
    description:
      "Purity as a discipline. Immaculate tailoring in ivory and grey, where every seam is considered and nothing is superfluous. Minimalism at its most serene.",
    galleryImages: gallery("/runway/jil-sander-ss2002.png"),
    tags: ["Minimalism", "Tailoring"],
  },
  {
    id: "paloma-wool-ss23",
    title: "Paloma Wool SS23 Show",
    designer: "Paloma Lanna",
    brand: "Paloma Wool",
    year: 2023,
    season: "Spring / Summer",
    city: "Barcelona",
    thumbnail: "/runway/paloma-wool-ss23.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=paloma+wool+ss23+show",
    description:
      "A contemporary, art-led presentation that blurs the line between fashion and object. Warm tones, playful proportions and a distinctly modern romance.",
    galleryImages: gallery("/runway/paloma-wool-ss23.png"),
    tags: ["Romantic", "Minimalism"],
  },
  {
    id: "margiela-ss1998",
    title: "Maison Margiela SS 1998",
    designer: "Martin Margiela",
    brand: "Maison Margiela",
    year: 1998,
    season: "Spring / Summer",
    city: "Paris",
    thumbnail: "/runway/margiela-ss1998.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=martin+margiela+ss+1998+runway",
    description:
      "Deconstruction as philosophy. Exposed seams, raw hems and garments that reveal their own making. Margiela questioned everything a runway show was supposed to be.",
    galleryImages: gallery("/runway/margiela-ss1998.png"),
    tags: ["Avant-garde", "Belgian", "Minimalism"],
  },
  {
    id: "cdg-fw1997",
    title: "Comme des Garçons FW 1997",
    designer: "Rei Kawakubo",
    brand: "Comme des Garçons",
    year: 1997,
    season: "Fall / Winter",
    city: "Paris",
    thumbnail: "/runway/cdg-fw1997.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=comme+des+garcons+fw+1997+runway",
    description:
      'The legendary "Body Meets Dress" collection. Kawakubo padded and reshaped the human form, turning the body itself into a question. Conceptual fashion at its boldest.',
    galleryImages: gallery("/runway/cdg-fw1997.png"),
    tags: ["Japanese", "Avant-garde"],
  },
  {
    id: "ann-demeulemeester-fw1996",
    title: "Ann Demeulemeester FW 1996",
    designer: "Ann Demeulemeester",
    brand: "Ann Demeulemeester",
    year: 1996,
    season: "Fall / Winter",
    city: "Paris",
    thumbnail: "/runway/ann-demeulemeester-fw1996.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=ann+demeulemeester+fw+1996+runway",
    description:
      "Dark romance in its purest form. Fluid black tailoring, poetic layering and a gothic sensibility that became the signature of Belgian avant-garde.",
    galleryImages: gallery("/runway/ann-demeulemeester-fw1996.png"),
    tags: ["Belgian", "Dark", "Romantic", "Tailoring"],
  },
  {
    id: "raf-simons-fw2001",
    title: "Raf Simons FW 2001",
    designer: "Raf Simons",
    brand: "Raf Simons",
    year: 2001,
    season: "Fall / Winter",
    city: "Paris",
    thumbnail: "/runway/raf-simons-fw2001.png",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=raf+simons+fw+2001+runway",
    description:
      "Sharp, youthful and precise. Simons brought a new modern minimalism to menswear, defining silhouettes that still echo across fashion two decades later.",
    galleryImages: gallery("/runway/raf-simons-fw2001.png"),
    tags: ["Belgian", "Minimalism", "Tailoring"],
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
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
