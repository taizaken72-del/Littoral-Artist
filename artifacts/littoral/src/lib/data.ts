export interface Artwork {
  id: string;
  title: string;
  medium: string;
  dimensions: string;
  image: string;
  featured?: boolean;
}

import artwork1 from "../assets/artwork-1.png";
import artwork2 from "../assets/artwork-2.png";
import artwork3 from "../assets/artwork-3.png";
import artwork4 from "../assets/artwork-4.png";
import artwork5 from "../assets/artwork-5.png";
import artwork6 from "../assets/artwork-6.png";
import artwork7 from "../assets/artwork-7.png";
import artwork8 from "../assets/artwork-8.png";

export const artworks: Artwork[] = [
  {
    id: "horizon-study-i",
    title: "Horizon Study I",
    medium: "Oil and sand on canvas",
    dimensions: "48\" × 60\"",
    image: artwork1,
    featured: true,
  },
  {
    id: "deep-water-elegy",
    title: "Deep Water Elegy",
    medium: "Mixed media on linen",
    dimensions: "60\" × 72\"",
    image: artwork2,
    featured: true,
  },
  {
    id: "coastal-convergence",
    title: "Coastal Convergence",
    medium: "Acrylic and ash on canvas",
    dimensions: "36\" × 48\"",
    image: artwork3,
  },
  {
    id: "midnight-swell",
    title: "Midnight Swell",
    medium: "Oil on canvas",
    dimensions: "72\" × 72\"",
    image: artwork4,
    featured: true,
  },
  {
    id: "salt-and-shadow",
    title: "Salt and Shadow",
    medium: "Mixed media on wood panel",
    dimensions: "40\" × 40\"",
    image: artwork5,
  },
  {
    id: "pacific-tide",
    title: "Pacific Tide",
    medium: "Oil and pigment on canvas",
    dimensions: "48\" × 60\"",
    image: artwork6,
  },
  {
    id: "stillness-descending",
    title: "Stillness Descending",
    medium: "Acrylic on linen",
    dimensions: "60\" × 48\"",
    image: artwork7,
  },
  {
    id: "memory-of-water",
    title: "Memory of Water",
    medium: "Oil on canvas",
    dimensions: "36\" × 36\"",
    image: artwork8,
  }
];
