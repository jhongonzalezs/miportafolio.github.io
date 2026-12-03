import { motion } from "framer-motion";
import { ArrowUp, Briefcase, GitBranch, Mail, Terminal } from "lucide-react";
import { perfil } from "../data/portfolio";

export interface FooterProps {
  name?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({
  name = perfil.nombre,
  githubUrl = perfil.github,
  linkedinUrl = perfil.linkedin,
  email = perfil.email,
}: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 bg-zinc-950 px-4 py-10 text-zinc-400 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100 transition-colors hover:text-white"
          >
            <Terminal className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            <span>{name}</span>
          </a>
          <p className="text-xs text-zinc-500">
            © {CURRENT_YEAR} {name}. Todos los derechos reservados.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            whileHover={{ y: -2 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:text-indigo-400"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </motion.a>

          <motion.a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            whileHover={{ y: -2 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:text-indigo-400"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </motion.a>

          <motion.a
            href={`mailto:${email}`}
            aria-label="Enviar correo electrónico"
            whileHover={{ y: -2 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:text-indigo-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </motion.a>

          <motion.a
            href="#inicio"
            aria-label="Volver arriba"
            whileHover={{ y: -2 }}
            className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 text-xs font-medium text-zinc-300 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:text-white"
          >
            <span>Subir</span>
            <ArrowUp className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
