import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Cloud,
  Download,
  GitBranch,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { perfil } from "../data/portfolio";

export interface PerfilData {
  nombre: string;
  titulo: string;
  descripcion: string;
  email: string;
  telefono: string;
  ubicacion: string;
  github: string;
  linkedin: string;
  cvUrl: string;
}

export interface HeroHighlight {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export interface HeroProps {
  profile?: PerfilData;
  avatarUrl?: string;
  highlights?: readonly HeroHighlight[];
}

const DEFAULT_HIGHLIGHTS: readonly HeroHighlight[] = [
  {
    title: "Arquitectura LIMS",
    subtitle: "Multi-Tenant · React & Django",
    icon: Layers,
  },
  {
    title: "Cloud & DevOps",
    subtitle: "AWS S3, ECS · Docker · CI/CD",
    icon: Cloud,
  },
  {
    title: "Seguridad & Streaming",
    subtitle: "SAML 2.0, JWT · NDJSON",
    icon: ShieldCheck,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Hero({
  profile = perfil,
  avatarUrl = `${import.meta.env.BASE_URL}img/perfil.png`,
  highlights = DEFAULT_HIGHLIGHTS,
}: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-zinc-950 px-4 pt-28 pb-20 text-zinc-100 sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)]" />
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.25, 0.4, 0.25],
          }}
          transition={{
            duration: 9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 11,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute right-0 bottom-0 h-[26rem] w-[26rem] rounded-full bg-violet-500/15 blur-3xl"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md sm:text-sm"
          >
            <span className="flex items-center gap-2 text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Disponible para nuevos retos
            </span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="flex items-center gap-1.5 text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              {profile.ubicacion}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl"
          >
            {profile.nombre}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-lg font-semibold tracking-tight text-transparent sm:text-2xl"
          >
            {profile.titulo}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profile.descripcion}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href={profile.cvUrl}
              download
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-400 hover:shadow-indigo-500/40"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Descargar CV</span>
            </motion.a>

            <motion.a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:bg-white/10 hover:text-white"
            >
              <GitBranch className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-400"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:bg-white/10 hover:text-white"
            >
              <Briefcase className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-400"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-indigo-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contactar</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-transparent to-violet-500/20 opacity-60"
            />

            <div className="flex items-center gap-4 border-b border-white/10 pb-6">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-indigo-400/30 bg-zinc-900 shadow-lg shadow-indigo-500/10">
                <img
                  src={avatarUrl}
                  alt={profile.nombre}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center rounded-md border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                  Ingeniería & Cloud
                </span>
                <p className="mt-2 truncate text-base font-semibold text-white">
                  {profile.nombre}
                </p>
                <p className="truncate text-xs text-zinc-400">{profile.email}</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.4 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-zinc-900/60 p-3.5 transition-colors hover:border-indigo-400/40 hover:bg-zinc-900/90"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-100">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-zinc-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#stack"
        aria-label="Desplazar hacia el stack tecnológico"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.9, duration: 0.5 },
          y: {
            delay: 0.9,
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 p-2 text-zinc-400 backdrop-blur-md transition-colors hover:border-indigo-400/40 hover:text-indigo-400"
      >
        <ChevronDown className="h-5 w-5" aria-hidden="true" />
      </motion.a>
    </section>
  );
}

export default Hero;
