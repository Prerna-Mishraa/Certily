import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/CartContext";
import logoImg from "@/assets/certily/logo.png";

const AGE_GROUPS: { label: string; dot: string; to: any }[] = [
  { label: "Pre-elementary", dot: "bg-[#FF6B4A]", to: "/ai-courses/pre-elementary" },
<<<<<<< Updated upstream
  { label: "Elementary", dot: "bg-[#FDB92F]", to: "/learning" },
=======
  { label: "Elementary", dot: "bg-[#FDB92F]", to: "/ai-courses/elementary" },
>>>>>>> Stashed changes
  { label: "Middle School", dot: "bg-[#14B8A6]", to: "/learning" },
  { label: "High School", dot: "bg-[#2F6BFF]", to: "/learning" },
  { label: "College & Universities", dot: "bg-[#8B5CF6]", to: "/learning" },
  { label: "Professional", dot: "bg-[#0F5C4A]", to: "/learning" },
];

// Temporary mapping to existing routes. Change when the new pages exist.
const NAV_LINKS: { to: any; label: string }[] = [
  { to: "/learning", label: "Skills & pathways" },
  { to: "/certcia-way", label: "How it works" },
  { to: "/learning/select", label: "Packages" },
  { to: "/for-enterprises", label: "For schools" },
  { to: "/about", label: "About" },
];

const NAV_ITEM =
  "relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [whoOpen, setWhoOpen] = useState(false);
  const whoRef = useRef<HTMLDivElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { cartCount } = useCart();

  useEffect(() => {
    setOpen(false);
    setWhoOpen(false);
  }, [path]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (whoRef.current && !whoRef.current.contains(e.target as Node)) setWhoOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const isActive = (to: string) => path === to || path.startsWith(`${to}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E4E2F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
<Link to="/" aria-label="Certcia home" className="flex shrink-0 items-center gap-2.5">
  <img
    src={logoImg}
    alt=""
    width={36}
    height={36}
    decoding="async"
    draggable={false}
    className="h-9 w-9 rounded-[10px] object-cover"
  />
  <span className="font-display text-[22px] font-extrabold tracking-tight text-[#0D0C1D]">
    Certcia
  </span>
  <span className="hidden text-[9px] font-bold uppercase leading-tight tracking-[0.14em] text-[#5A5872] sm:block">
    Skill-based AI
    <br />
    Academy
  </span>
</Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          <div ref={whoRef} className="relative">
            <button
              type="button"
              onClick={() => setWhoOpen((v) => !v)}
              aria-expanded={whoOpen}
              className={cn(NAV_ITEM, "text-[#1C1D1F] hover:bg-[#F7F8FC]")}
            >
              Who is learning?
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", whoOpen && "rotate-180")} />
            </button>
            {whoOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#E4E2F0] bg-white p-2 shadow-[0_16px_48px_-16px_rgba(15,21,51,0.18)]">
                {AGE_GROUPS.map((g) => (
                  <Link
                    key={g.label}
                    to={g.to}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#1C1D1F] hover:bg-[#F7F8FC]"
                  >
                    <span className={cn("h-2.5 w-2.5 rounded-full", g.dot)} />
                    {g.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={cn(
                NAV_ITEM,
                isActive(link.to) ? "text-[#5B4CF5]" : "text-[#1C1D1F] hover:bg-[#F7F8FC]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {cartCount > 0 && (
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative rounded-full p-2 text-[#5A5872] hover:bg-[#F7F8FC]"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#5B4CF5] text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </Link>
          )}
          <Link
            to="/contact"
            className="hidden h-10 items-center rounded-full border border-[#E4E2F0] bg-white px-5 text-[13px] font-semibold text-[#1C1D1F] transition-colors hover:bg-[#F7F8FC] sm:inline-flex"
          >
            Talk to us
          </Link>
          <Link
            to="/learning/select"
            className="hidden h-10 items-center rounded-full bg-[#5B4CF5] px-6 text-[13px] font-bold text-white shadow-[0_8px_24px_-10px_rgba(91,76,245,0.55)] transition-all hover:bg-[#4A3BE8] sm:inline-flex"
          >
            Enrol
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-[#1C1D1F] hover:bg-[#F7F8FC] lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-[#E4E2F0] bg-white px-4 pb-5 pt-3 lg:hidden">
          <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#9896A9]">
            Who is learning?
          </p>
          <div className="mb-3 grid grid-cols-2 gap-1.5">
            {AGE_GROUPS.map((g) => (
              <Link
                key={g.label}
                to={g.to}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium hover:bg-[#F7F8FC]"
              >
                <span className={cn("h-2 w-2 shrink-0 rounded-full", g.dot)} />
                {g.label}
              </Link>
            ))}
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="flex rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-[#F7F8FC]"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E4E2F0] pt-3">
            <Link
              to="/contact"
              className="flex h-11 items-center justify-center rounded-full border border-[#E4E2F0] text-sm font-semibold"
            >
              Talk to us
            </Link>
            <Link
              to="/learning/select"
              className="flex h-11 items-center justify-center rounded-full bg-[#5B4CF5] text-sm font-bold text-white"
            >
              Enrol
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}