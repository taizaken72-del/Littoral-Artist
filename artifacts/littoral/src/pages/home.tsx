import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";
export default function Home() {
  const featured = artworks.filter((a) => a.featured).slice(0, 3);

  return (
    <div className="w-full flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#183C3F] text-[#F8F6F2]">
        <FadeIn className="z-10 flex flex-col items-center justify-center text-center px-4" duration={1.2}>
          <div className="flex flex-col items-center mb-12 select-none">
            <h1 className="font-serif text-[4rem] md:text-[7rem] tracking-[0.25em] font-light text-white leading-none mb-6">
              LITTORAL
            </h1>
            <p className="font-serif text-sm md:text-base tracking-wider text-white/70 mb-3">
              By Jonathan Greenberg
            </p>
            <div className="w-24 h-px bg-white/30 mb-5" />
            <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/50 font-light">
              Where Land and Sea Meet
            </p>
          </div>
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
          <p className="font-serif italic text-3xl md:text-5xl leading-tight text-[#1C1C1C] opacity-90">
            "Littoral exists in the space where elements converge — land and sea, stillness and movement, memory and horizon."
          </p>
        </FadeIn>
      </section>
      {/* Story Section */}
      <section className="py-32 px-6 md:px-16 max-w-screen-xl mx-auto w-full text-center">
        <FadeIn>
          <h2 className="font-serif text-3xl md:text-4xl text-[#1C1C1C] mb-8">The Coastal Dialogue</h2>
          <p className="text-lg md:text-xl text-[#1C1C1C]/70 max-w-2xl mx-auto font-light leading-relaxed">
            Created on the Pacific coast, the collection reflects a quiet dialogue between ocean, landscape, and form. Each piece is a meditation on the elemental forces that shape our environment.
          </p>
        </FadeIn>
      </section>
      {/* Collector CTA */}
      <section className="py-32 bg-[#1C1C1C] text-[#F8F6F2] flex flex-col items-center justify-center px-6 text-center">
        <FadeIn className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">For Private Collectors</h2>
          <p className="text-[#B8C0C2] mb-12 text-lg">Available by inquiry only. The collection is viewable by appointment in our coastal gallery space.</p>
          <Link href="/viewing" className="inline-block border border-[#BFA37A] text-[#BFA37A] px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#BFA37A] hover:text-[#1C1C1C] transition-colors">
            Request Acquisition
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
