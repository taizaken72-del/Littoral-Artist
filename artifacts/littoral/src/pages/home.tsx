import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";
import logoPath from "@assets/LITTORAL_-_2_1777751801101.png";

export default function Home() {
  const featured = artworks.filter((a) => a.featured).slice(0, 3);

  return (
    <div className="w-full flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#183C3F] text-[#F8F6F2]">
        <div className="absolute inset-0 z-0 bg-[#1C2A2E]"></div>
        <FadeIn className="z-10 flex flex-col items-center justify-center text-center px-4" duration={1.2}>
          <img src={logoPath} alt="LITTORAL" className="w-[300px] md:w-[500px] mb-12" style={{ mixBlendMode: "screen" }} />
          <Link href="/viewing" className="group flex items-center space-x-3 text-sm tracking-[0.2em] uppercase opacity-80 hover:opacity-100 transition-opacity">
            <span>Private Viewing</span>
            <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>
      </section>
      {/* Featured Works */}
      <section className="py-32 px-6 md:px-16 max-w-screen-2xl mx-auto w-full">
        <FadeIn>
          <div className="flex flex-col md:flex-row items-end justify-between mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C]">Selected Works</h2>
            <Link href="/collection" className="group flex items-center space-x-2 text-sm tracking-widest uppercase text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors mt-6 md:mt-0">
              <span>View Collection</span>
              <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {featured.map((artwork, i) => (
            <FadeIn key={artwork.id} delay={i * 0.15}>
              <Link href={`/collection/${artwork.id}`} className="group block cursor-pointer">
                <div className="overflow-hidden aspect-[3/4] mb-6 bg-[#EAE3D9]">
                  <img 
                    src={artwork.image} 
                    alt={artwork.title} 
                    className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[#1C1C1C] mb-2">{artwork.title}</h3>
                <p className="text-sm text-[#B8C0C2] mb-1">{artwork.medium}</p>
                <p className="text-sm tracking-widest uppercase text-[#BFA37A] mt-4 opacity-0 group-hover:opacity-100 transition-opacity">Inquiry</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
      {/* Philosophy Quote */}
      <section className="py-32 bg-[#EAE3D9] flex items-center justify-center px-6 text-center">
        <FadeIn className="max-w-4xl mx-auto">
          <p className="font-serif text-2xl md:text-[2.15rem] leading-relaxed text-[#1C1C1C] opacity-90">
            "Littoral exists in the space where elements converge —
            where land dissolves into sea, and stillness meets motion."
          </p>
          <p className="font-serif text-xl md:text-2xl leading-relaxed text-[#1C1C1C]/70 mt-8">
            Each piece is a reflection of this meeting point —
            raw, fluid, and deeply connected to the natural world.
          </p>
        </FadeIn>
      </section>
      {/* Story Section */}
      <section className="py-32 px-6 md:px-16 max-w-screen-xl mx-auto w-full text-center">
        <FadeIn>
          <p className="text-lg md:text-xl text-[#1C1C1C]/70 max-w-2xl mx-auto font-light leading-relaxed">
            A quiet exploration of contrast and balance —
            texture and flow, depth and light.
          </p>
          <p className="text-lg md:text-xl text-[#1C1C1C]/70 max-w-2xl mx-auto font-light leading-relaxed mt-6">
            Created on the Pacific coast of Costa Rica,
            each work carries the rhythm of the ocean
            and the grounding presence of the earth.
          </p>
        </FadeIn>
      </section>
      {/* Collector CTA + Footer */}
      <section className="py-32 pb-16 bg-[#1C1C1C] text-[#F8F6F2] flex flex-col items-center justify-center px-6 text-center">
        <FadeIn className="max-w-2xl mx-auto flex flex-col items-center">
          <p className="text-[#B8C0C2] mb-12 text-lg">For private collectors and curated spaces.</p>
          <Link href="/viewing" className="inline-block border border-[#BFA37A] text-[#BFA37A] px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#BFA37A] hover:text-[#1C1C1C] transition-colors">
            Request Information
          </Link>
        </FadeIn>
        <div className="mt-20 pt-8 border-t border-white/10 w-full max-w-2xl flex flex-col md:flex-row items-center justify-center gap-8 text-sm tracking-widest uppercase text-[#6B7280]">
          <a href="mailto:romi@nosaraart.com" className="hover:text-[#F8F6F2] transition-colors">
            romi@nosaraart.com
          </a>
          <span className="hidden md:block">—</span>
          <a href="https://www.instagram.com/nosaraart?igsh=MWFxYmR3dm1teXI0cQ==" target="_blank" rel="noopener noreferrer" className="hover:text-[#F8F6F2] transition-colors">
            Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
