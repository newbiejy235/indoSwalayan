"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Product", href: "#product", id: "product" },
  { label: "Contact", href: "#contact", id: "contact" },
  { label: "Dashboard", href: "/login", id: "dashboard" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "product", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex w-full justify-center md:right-auto md:left-1/2 md:w-auto md:-translate-x-1/2 md:px-4">
      <nav
        className={`flex w-full items-center justify-between gap-4 overflow-x-auto rounded-none px-5 py-3 text-white transition-all duration-300 [font-family:var(--font-jakarta)] md:w-auto md:max-w-full md:gap-12 md:rounded-b-[28px] md:px-14 md:py-4 ${
          isScrolled
            ? "border-b border-white/15 bg-[#1C393F]/75 shadow-sm backdrop-blur-md"
            : "bg-[#1C393F]"
        }`}
      >
        <img
          src="/images/logoPutih2.png"
          alt="IndoSwalayan"
          className="h-7 w-auto shrink-0 sm:h-9"
        />
        <ul className="flex items-center gap-4 whitespace-nowrap text-xs font-medium sm:gap-8 sm:text-sm md:gap-10 md:text-base">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="group relative inline-block py-1 transition-colors hover:text-[#EEBE20]"
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[3px] rounded-full bg-[#EEBE20] transition-all duration-300 ${
                    active === link.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}