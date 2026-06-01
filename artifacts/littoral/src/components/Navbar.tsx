import { Link, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = cn(
    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-8 md:px-16 flex items-center justify-between",
    {
      "bg-transparent text-white": isHome && !scrolled,
      "bg-background/90 backdrop-blur-md text-foreground shadow-sm": !isHome || scrolled,
    }
  );

  const linkClass = "text-sm tracking-widest uppercase transition-colors hover:opacity-70";

  return (
    <nav className={navClass}>
      <Link href="/" className="font-serif text-2xl tracking-[0.15em] font-light">
        LITTORAL
      </Link>
      <div className="hidden md:flex items-center space-x-12">
        <Link href="/collection" className={linkClass}>Collection</Link>
        <Link href="/custom-order" className={linkClass}>Custom Order</Link>
        <Link href="/about" className={linkClass}>About</Link>
        <Link href="/viewing" className={linkClass}>Private Viewing</Link>
      </div>
    </nav>
  );
}
