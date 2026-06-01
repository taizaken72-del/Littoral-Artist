import { Link, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/collection", label: "Collection" },
  { href: "/custom-order", label: "Custom Order" },
  { href: "/about", label: "About" },
  { href: "/viewing", label: "Private Viewing" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isDark = isHome && !scrolled && !menuOpen;

  const navClass = cn(
    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-8 lg:px-16 flex items-center justify-between",
    {
      "bg-transparent text-white": isDark,
      "bg-background/90 backdrop-blur-md text-foreground shadow-sm": !isDark,
    }
  );

  const linkClass = "text-sm tracking-widest uppercase transition-colors hover:opacity-70";

  return (
    <>
      <nav className={navClass}>
        <Link
          href="/"
          className="font-serif text-2xl tracking-[0.15em] font-light relative z-10"
        >
          LITTORAL
        </Link>

        <div className="hidden lg:flex items-center space-x-12">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden relative z-10 -mr-2 p-2"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-background text-foreground lg:hidden transition-all duration-300 flex flex-col items-center justify-center",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center space-y-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-serif text-3xl tracking-wide transition-colors hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
