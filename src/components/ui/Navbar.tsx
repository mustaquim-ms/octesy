"use client";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeDollarSign,
  Cpu,
  Home,
  Layers,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { name: "Home", href: "hero", icon: Home, type: "scroll" },
  { name: "Audit", href: "audit", icon: ShieldCheck, type: "route" }, // New Audit Item
  { name: "Services", href: "services", icon: Cpu, type: "scroll" },
  { name: "Archives", href: "archives", icon: Layers, type: "scroll" },
  { name: "Team", href: "team", icon: Users, type: "scroll" },
  { name: "Pricing", href: "pricing", icon: BadgeDollarSign, type: "scroll" },
  { name: "Contact", href: "contact", icon: MessageSquare, type: "scroll" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);
  const isScrollingManually = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    // If on audit page, set active tab to Audit
    if (pathname === "/audit") {
      setActiveTab("Audit");
      return;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
      if (isScrollingManually.current) return;

      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;

      if (windowHeight + scrollY >= scrollHeight - 50) {
        setActiveTab("Contact");
        return;
      }

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        if (item.type === "scroll") {
          const section = document.getElementById(item.href);
          if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= windowHeight / 3) {
              setActiveTab(item.name);
              break;
            }
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const scrollToSection = (e: React.MouseEvent, id: string, name: string) => {
    if (pathname !== "/") return; // Allow default Link behavior if not on home

    e.preventDefault();
    isScrollingManually.current = true;
    setActiveTab(name);

    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setTimeout(() => {
        isScrollingManually.current = false;
      }, 800);
    }
  };

  return (
    <nav className="fixed top-6 left-6 z-[1000] flex items-center">
      <motion.div
        animate={{
          padding: isScrolled ? "6px" : "10px",
          backgroundColor: isScrolled
            ? "rgba(0, 0, 0, 0.9)"
            : "rgba(255, 255, 255, 0.9)",
          borderColor: isScrolled
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(0, 0, 0, 0.05)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="flex items-center gap-1 rounded-full border backdrop-blur-2xl shadow-2xl overflow-hidden"
      >
        <div className="pl-2">
          <Link href="/">
            <motion.div
              animate={{
                width: isScrolled ? 35 : 60,
                height: isScrolled ? 35 : 60,
              }}
              className="relative cursor-pointer"
            >
              <Image
                src={isScrolled ? "/footer.webp" : "/logo.png"}
                alt="Logo"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </Link>
        </div>

        {!isScrolled && <div className="h-6 w-[1px] bg-black/10 mx-2" />}

        <div className="flex items-center gap-1 pr-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.name;
            const isExternal = item.type === "route";

            return (
              <Link
                key={item.name}
                href={isExternal ? item.href : `/#${item.href}`}
                onClick={(e) =>
                  !isExternal && scrollToSection(e, item.href, item.name)
                }
                className="relative px-3 py-2 md:px-5 md:py-2.5 rounded-full transition-all group"
              >
                <div className="flex items-center gap-2 relative z-10">
                  <item.icon
                    size={isScrolled ? 18 : 16}
                    className={`transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : isScrolled
                          ? "text-zinc-400"
                          : "text-zinc-500"
                    }`}
                  />
                  <AnimatePresence mode="wait">
                    {!isScrolled && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className={`font-bold text-[11px] uppercase tracking-widest overflow-hidden whitespace-nowrap ${
                          isActive ? "text-white" : "text-zinc-500"
                        }`}
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                {isActive && (
                  <motion.div
                    layoutId="active-pill-highlight"
                    className="absolute inset-0 bg-[#8CC63F] rounded-full z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </motion.div>
    </nav>
  );
}
