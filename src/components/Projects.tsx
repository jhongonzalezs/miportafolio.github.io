import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Cloud,
  Code2,
  ExternalLink,
  FolderGit2,
  Monitor,
  Server,
  ShoppingBag,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { proyectos } from "../data/portfolio";

export interface ProyectoItem {
  titulo: string;
  categoria: string;
  descripcion: string;
  link?: string | null;
  github?: string | null;
}

export interface ProjectsProps {
  items?: readonly ProyectoItem[];
  title?: string;
  subtitle?: string;
}

function getCategoryIcon(category: string): LucideIcon {
  const normalized = category.toLowerCase();
  if (normalized.includes("empresarial")) return Building2;
  if (normalized.includes("cloud")) return Cloud;
  if (normalized.includes("backend")) return Server;
  if (normalized.includes("desktop")) return Monitor;
  if (normalized.includes("mobile")) return Smartphone;
  if (normalized.includes("web")) return ShoppingBag;
  if (normalized.includes("herramienta")) return Wrench;
  return FolderGit2;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.06,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function Projects({
  items = proyectos,
  title = "Proyectos Destacados",
  subtitle = "Soluciones empresariales en producción, APIs escalables, aplicaciones multiplataforma y herramientas de software.",
}: ProjectsProps) {
  return (
    <section
      id="proyectos"
      className="relative overflow-hidden bg-zinc-950 px-4 py-24 text-zinc-100 sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/4 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-[24rem] w-[24rem] rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-400 uppercase">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            Portafolio
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            {subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project, index) => {
            const CategoryIcon = getCategoryIcon(project.categoria);
            const hasGithub = Boolean(project.github);
            const targetUrl = project.github ?? project.link ?? "#";

            return (
              <motion.article
                key={project.titulo}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-indigo-400/50 hover:bg-white/[0.08] hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.3)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/15 via-transparent to-violet-500/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                      <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.categoria}</span>
                    </span>

                    {!hasGithub && project.link && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Producción
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-indigo-200">
                    {project.titulo}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.descripcion}
                  </p>
                </div>

                <div className="relative z-10 mt-6 border-t border-white/10 pt-5">
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      {hasGithub ? (
                        <Code2 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      )}
                      <span>{hasGithub ? "Ver Código" : "Sitio Oficial"}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
