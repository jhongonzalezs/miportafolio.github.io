import { motion, type Variants } from "framer-motion";
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { educacion, experiencia } from "../data/portfolio";

export interface ExperienciaItem {
  cargo: string;
  empresa: string;
  periodo: string;
  descripcionCorta?: string;
  logros: readonly string[];
}

export interface EducacionDetalle {
  categoria: string;
  descripcion: string;
}

export interface EducacionItem {
  titulo: string;
  institucion: string;
  periodo: string;
  estado?: string;
  detalles: readonly EducacionDetalle[];
}

export interface ExperienceProps {
  experienceItems?: readonly ExperienciaItem[];
  educationItems?: readonly EducacionItem[];
}

interface ParsedAchievement {
  lead: string | null;
  body: string;
}

function splitAchievement(text: string): ParsedAchievement {
  const separatorIndex = text.indexOf(":");
  if (separatorIndex > 0 && separatorIndex <= 38) {
    return {
      lead: text.slice(0, separatorIndex),
      body: text.slice(separatorIndex + 1).trim(),
    };
  }
  return { lead: null, body: text };
}

const timelineItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function Experience({
  experienceItems = experiencia,
  educationItems = educacion,
}: ExperienceProps) {
  return (
    <section
      id="experiencia"
      className="relative overflow-hidden bg-zinc-950 px-4 py-24 text-zinc-100 sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute bottom-24 left-0 h-[24rem] w-[24rem] rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-400 uppercase">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Trayectoria
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Experiencia Profesional
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                Evolución, mantenimiento y desarrollo de sistemas empresariales de misión crítica, plataformas web escalables y soluciones cloud orientadas a impacto real.
              </p>
            </div>
          </motion.div>

          <div className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3.5 w-px bg-gradient-to-b from-indigo-500/60 via-white/15 to-transparent sm:left-4"
            />

            <div className="space-y-8">
              {experienceItems.map((item, index) => (
                <motion.article
                  key={`${item.empresa}-${item.periodo}`}
                  custom={index}
                  variants={timelineItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative pl-11 sm:pl-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-indigo-400 bg-zinc-950 shadow-[0_0_16px_rgba(129,140,248,0.6)] sm:left-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  </span>

                  <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-indigo-400/35 hover:bg-white/[0.07]">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white sm:text-xl">
                          {item.cargo}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-indigo-400">
                          <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{item.empresa}</span>
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-300">
                        <Calendar className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                        <span>{item.periodo}</span>
                      </span>
                    </div>

                    {item.descripcionCorta && (
                      <p className="mt-4 text-sm font-medium text-zinc-300">
                        {item.descripcionCorta}
                      </p>
                    )}

                    <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                      {item.logros.map((logro) => {
                        const { lead, body } = splitAchievement(logro);
                        return (
                          <li
                            key={logro}
                            className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                              aria-hidden="true"
                            />
                            <span>
                              {lead && (
                                <strong className="font-semibold text-zinc-200">
                                  {lead}:{" "}
                                </strong>
                              )}
                              {body}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-20 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Formación
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Educación Académica
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                Base sólida en ingeniería de sistemas, algoritmos, desarrollo de software e investigación aplicada.
              </p>
            </div>
          </motion.div>

          <div className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3.5 w-px bg-gradient-to-b from-emerald-500/60 via-white/15 to-transparent sm:left-4"
            />

            <div className="space-y-8">
              {educationItems.map((item, index) => (
                <motion.article
                  key={`${item.institucion}-${item.periodo}`}
                  custom={index}
                  variants={timelineItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative pl-11 sm:pl-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400 bg-zinc-950 shadow-[0_0_16px_rgba(52,211,153,0.55)] sm:left-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>

                  <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/35 hover:bg-white/[0.07]">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white sm:text-xl">
                          {item.titulo}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-emerald-400">
                          <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{item.institucion}</span>
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-300">
                        <Calendar className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>{item.periodo}</span>
                      </span>
                    </div>

                    {item.estado && (
                      <div className="mt-4">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.estado}</span>
                        </span>
                      </div>
                    )}

                    <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                      {item.detalles.map((detalle) => (
                        <li
                          key={detalle.categoria}
                          className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-zinc-200">
                              {detalle.categoria}:{" "}
                            </strong>
                            {detalle.descripcion}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
