export type Runway = {
  id: string;
  title: string;
  designer: string;
  brand: string;
  year: number;
  season: string;
  city: string;
  thumbnail: string;
  youtubeUrl: string;
  description: string;
  galleryImages: string[];
  tags: string[];
};

export const DISCOVER_QUERIES = [
  // Designers
  "Early McQueen",
  "Martin Margiela archive",
  "Yohji Yamamoto",
  "Comme des Garçons",
  "Rick Owens",
  "Raf Simons",
  "Issey Miyake",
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
];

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
];
