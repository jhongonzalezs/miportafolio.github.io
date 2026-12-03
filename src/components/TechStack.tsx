import { useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  type Variants,
} from "framer-motion";
import {
  Atom,
  Box,
  Braces,
  Brain,
  Cloud,
  Code2,
  Compass,
  Container,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  HardDrive,
  Layers,
  Palette,
  Server,
  Shield,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import {
  stackTecnologico,
  type StackItemData,
  type TechCategory,
  type TechProficiency,
} from "../data/portfolio";

export interface TechStackProps {
  items?: readonly StackItemData[];
  title?: string;
  subtitle?: string;
}

interface TechCardProps {
  item: StackItemData;
  index: number;
}

type CategoryFilter = "Todas" | TechCategory;

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  "Todas",
  "Frontend",
  "Backend",
  "Bases de Datos",
  "Cloud & DevOps",
  "Data Science",
];

const ICON_MAP: Record<string, LucideIcon> = {
  Atom,
  Box,
  Braces,
  Brain,
  Cloud,
  Code2,
  Compass,
  Container,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  HardDrive,
  Layers,
  Palette,
  Server,
  Shield,
  Terminal,
};

const PROFICIENCY_STYLE: Record<TechProficiency, string> = {
  Avanzado: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  Intermedio: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
  "En aprendizaje": "border-amber-400/30 bg-amber-500/15 text-amber-300",
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: Math.min(index * 0.035, 0.35),
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

function TechCard({ item, index }: TechCardProps) {
  const [isSelected, setIsSelected] = useState<boolean>(false);
  const mouseX = useMotionValue<number>(0);
  const mouseY = useMotionValue<number>(0);
  const spotlightBackground = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${item.color}24, transparent 75%)`;

  const Icon = ICON_MAP[item.icono] ?? Terminal;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>): void => {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
  };

  return (
    <motion.div
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -6, scale: 1.015 }}
      onMouseMove={handleMouseMove}
      onClick={() => setIsSelected((prev) => !prev)}
      className="group relative flex cursor-default flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08]"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-90"
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div
          style={{
            boxShadow: `0 0 28px -8px ${item.color}66`,
            borderColor: `${item.color}38`,
          }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-zinc-900/90 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
        >
          <Icon
            style={{ color: item.color }}
            className="h-5 w-5"
            aria-hidden="true"
          />
        </div>

        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-all duration-300 ${
            PROFICIENCY_STYLE[item.nivel]
          } ${
            isSelected
              ? "translate-y-0 opacity-100"
              : "translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
          }`}
        >
          {item.nivel}
        </span>
      </div>

      <div className="relative z-10 mt-5">
        <h3 className="text-base font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
          {item.nombre}
        </h3>
        <p className="mt-1 text-xs font-medium text-zinc-400">
          {item.categoria}
        </p>
      </div>

      <div className="relative z-10 mt-4 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          style={{ backgroundColor: item.color }}
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            isSelected
              ? "w-full opacity-100"
              : "w-8 opacity-70 group-hover:w-full group-hover:opacity-100"
          }`}
        />
      </div>
    </motion.div>
  );
}

export function TechStack({
  items = stackTecnologico,
  title = "Mi Stack Tecnológico",
  subtitle = "Herramientas, frameworks, bases de datos y plataformas cloud que utilizo en el desarrollo, evolución y mantenimiento de software.",
}: TechStackProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Todas");

  const filteredItems =
    activeCategory === "Todas"
      ? items
      : items.filter((item) => item.categoria === activeCategory);

  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-zinc-950 px-4 py-24 text-zinc-100 sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-400 uppercase">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Habilidades Técnicas
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              {subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_FILTERS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "border-indigo-400/40 text-white"
                      : "border-white/10 bg-white/5 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-indigo-500/20"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <TechCard key={item.nombre} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default TechStack;
