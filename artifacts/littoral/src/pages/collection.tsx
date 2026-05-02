import { Link } from "wouter";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";

export default function Collection() {
  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-[1600px] mx-auto">
      <FadeIn className="mb-20 text-center md:text-left">
        <h1 className="font-serif text-5xl md:text-6xl text-[#1C1C1C] mb-6">The Collection</h1>
        <p className="text-lg text-[#B8C0C2] max-w-xl">
          An ongoing exploration of coastal thresholds. Works are available exclusively through private inquiry.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
        {artworks.map((artwork, i) => (
          <FadeIn key={artwork.id} delay={i * 0.1}>
            <Link href={`/collection/${artwork.id}`} className="group block cursor-pointer">
              <div className="overflow-hidden aspect-[4/5] mb-6 bg-[#EAE3D9]">
                <img 
                  src={artwork.image} 
                  alt={artwork.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="font-serif text-2xl text-[#1C1C1C] mb-2">{artwork.title}</h3>
              <p className="text-sm text-[#B8C0C2] mb-1">{artwork.medium}</p>
              <p className="text-xs text-[#B8C0C2] mb-4">{artwork.dimensions}</p>
              <p className="text-sm tracking-widest uppercase text-[#BFA37A] opacity-0 group-hover:opacity-100 transition-opacity">Available by inquiry</p>
            </Link>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
