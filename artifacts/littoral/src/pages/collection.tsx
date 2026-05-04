import { Link } from "wouter";
import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";

export default function Collection() {
  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-8 md:px-16 lg:px-24">
      <FadeIn className="mb-20 text-center md:text-left">
        <h1 className="font-serif text-5xl md:text-6xl text-[#1C1C1C] font-light tracking-widest mb-6">Collection</h1>
        <p className="font-sans text-lg text-[#6B7280] max-w-xl">
          A curated selection of original works.<br />Each piece is unique and available by inquiry.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {artworks.map((artwork, i) => (
          <FadeIn key={artwork.id} delay={i * 0.05}>
            <Link href={`/collection/${artwork.id}`} className="group block">
              <div className="overflow-hidden aspect-[3/4] mb-5 bg-[#EAE3D9]">
                <img
                  src={artwork.images[0]}
                  alt={artwork.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="font-serif text-xl text-[#1C1C1C] mb-1">{artwork.title}</h3>
              <p className="text-sm text-[#B8C0C2] mb-3">{artwork.medium}</p>
              <p className="text-xs tracking-widest uppercase text-[#BFA37A] opacity-0 group-hover:opacity-100 transition-opacity">
                View piece →
              </p>
            </Link>
          </FadeIn>
        ))}
      </div>

      <div className="mt-32 py-12 border-t border-[#EAE3D9] flex items-center justify-center gap-8">
        <a href="mailto:romi@nosaraart.com" className="text-[#1C1C1C]/40 hover:text-[#1C1C1C] transition-colors">
          <Mail className="w-5 h-5" />
        </a>
        <a href="https://www.instagram.com/nosaraart?igsh=MWFxYmR3dm1teXI0cQ==" target="_blank" rel="noopener noreferrer" className="text-[#1C1C1C]/40 hover:text-[#1C1C1C] transition-colors">
          <SiInstagram className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
