import { Link, useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";

export default function ArtworkDetail({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation();
  const artwork = artworks.find(a => a.id === params.id);

  if (!artwork) {
    setLocation("/collection");
    return null;
  }

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-[1600px] mx-auto flex flex-col">
      <FadeIn className="mb-12">
        <Link href="/collection" className="inline-flex items-center space-x-2 text-sm tracking-widest uppercase text-[#B8C0C2] hover:text-[#1C1C1C] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>
      </FadeIn>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        <FadeIn className="w-full lg:w-2/3" delay={0.1}>
          <div className="bg-[#EAE3D9] w-full">
            <img 
              src={artwork.image} 
              alt={artwork.title} 
              className="w-full h-auto object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn className="w-full lg:w-1/3 lg:sticky lg:top-40" delay={0.2}>
          <h1 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">{artwork.title}</h1>
          
          <div className="space-y-4 mb-12 border-t border-b border-[#EAE3D9] py-8">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#B8C0C2] mb-1">Medium</p>
              <p className="text-[#1C1C1C]">{artwork.medium}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#B8C0C2] mb-1">Dimensions</p>
              <p className="text-[#1C1C1C]">{artwork.dimensions}</p>
            </div>
            <div className="pt-4">
              <p className="text-sm tracking-widest uppercase text-[#1C1C1C]">Available by inquiry</p>
            </div>
          </div>

          <Link href="/viewing" className="w-full block text-center border border-[#1C1C1C] text-[#1C1C1C] px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#1C1C1C] hover:text-[#F8F6F2] transition-colors">
            Request Acquisition
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
