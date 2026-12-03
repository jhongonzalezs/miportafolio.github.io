import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { Download, Menu, Terminal, X } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { perfil } from "../data/portfolio";

function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName?: string;
  cvUrl?: string;
  items?: readonly NavItem[];
}

const DEFAULT_NAV_ITEMS: readonly NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Stack", href: "#stack" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar({
  brandName = "Jhon González",
  cvUrl = perfil.cvUrl,
  items = DEFAULT_NAV_ITEMS,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [activeHref, setActiveHref] = useState<string>(items[0]?.href ?? "#inicio");

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      for (let index = items.length - 1; index >= 0; index -= 1) {
        const item = items[index];
        const sectionId = item.href.replace("#", "");
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveHref(item.href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (href: string): void => {
    setActiveHref(href);
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Navegación principal"
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6",
            isScrolled
              ? "border-white/15 bg-zinc-950/80 shadow-2xl shadow-black/50 backdrop-blur-xl"
              : "border-white/10 bg-white/5 shadow-lg shadow-black/25 backdrop-blur-md"
          )}
        >
          <a
            href="#inicio"
            onClick={() => handleLinkClick("#inicio")}
            className="group flex items-center gap-2.5 text-zinc-100 transition-colors hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-400 transition-transform duration-300 group-hover:scale-105 group-hover:border-indigo-400/60">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              {brandName}
              <span className="text-indigo-400">.dev</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={cn(
                      "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/10"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <motion.a
              href={cvUrl}
              download
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-400 hover:shadow-indigo-500/40 md:inline-flex"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Descargar CV</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/90 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {items.map((item, index) => {
                  const isActive = activeHref === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.2 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => handleLinkClick(item.href)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "border border-indigo-400/20 bg-indigo-500/15 text-indigo-300"
                            : "text-zinc-300 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-3 border-t border-white/10 pt-3">
                <a
                  href={cvUrl}
                  download
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Descargar CV</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

export default Navbar;
