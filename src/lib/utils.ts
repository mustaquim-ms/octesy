import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { SmoothInertiaScroller } from "./smoothScroll";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

let activeScroller: SmoothInertiaScroller | null = null;

export function registerScroller(instance: SmoothInertiaScroller | null) {
  activeScroller = instance;
}

export function scrollToTop() {
  if (typeof window === "undefined") return;
  if (activeScroller) {
    activeScroller.scrollTo(0);
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function scrollToSection(id: string) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;

  if (activeScroller) {
    activeScroller.scrollTo(el, -24);
    return;
  }

  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollToContact() {
  scrollToSection("contact");
}
