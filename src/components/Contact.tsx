import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  GitBranch,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { perfil } from "../data/portfolio";

export interface ContactProfile {
  email: string;
  telefono: string;
  ubicacion: string;
  github: string;
  linkedin: string;
}

export interface ContactFormValues {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
}

export interface ContactProps {
  profile?: ContactProfile;
}

type SubmissionStatus = "idle" | "submitting" | "sent" | "error";

const INITIAL_FORM: ContactFormValues = {
  nombre: "",
  email: "",
  asunto: "",
  mensaje: "",
};

// Credenciales EmailJS
const EMAILJS_SERVICE_ID = "service_mmv9b8b";
const EMAILJS_TEMPLATE_ID = "template_w5pdfej";
const EMAILJS_PUBLIC_KEY = "gpNikvvdbYnqQmxnr";

export function Contact({ profile = perfil }: ContactProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");

    const templateParams = {
      name: formValues.nombre,
      email: formValues.email,
      subject: formValues.asunto,
      message: formValues.mensaje,
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setFormValues(INITIAL_FORM);
      window.setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const cleanPhoneHref = `tel:${profile.telefono.replace(/\s+/g, "")}`;

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-zinc-950 px-4 py-24 text-zinc-100 sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute top-12 left-0 h-[22rem] w-[22rem] rounded-full bg-violet-500/10 blur-3xl" />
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
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Contacto
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Construyamos algo de alto impacto
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            Disponible para oportunidades Full Stack, arquitectura de software, consultoría técnica y proyectos freelance.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">
                Información directa
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Puedes escribirme mediante el formulario o contactarme directamente por cualquiera de estos canales.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 backdrop-blur-md">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-400">Email</p>
                      <p className="truncate text-sm font-semibold text-zinc-100 hover:text-indigo-300">
                        {profile.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copiar correo electrónico"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-indigo-400/40 hover:text-indigo-300"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <a
                  href={cleanPhoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 backdrop-blur-md transition-colors hover:border-indigo-400/35"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-zinc-400">Teléfono</p>
                    <p className="text-sm font-semibold text-zinc-100">
                      {profile.telefono}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 backdrop-blur-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-zinc-400">Ubicación</p>
                    <p className="text-sm font-semibold text-zinc-100">
                      {profile.ubicacion}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Perfiles profesionales
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-indigo-400/45 hover:text-white"
                >
                  <GitBranch className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-indigo-400/45 hover:text-white"
                >
                  <Briefcase className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-nombre"
                    className="mb-2 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="contact-nombre"
                    name="nombre"
                    type="text"
                    required
                    value={formValues.nombre}
                    onChange={handleChange}
                    placeholder="Ej. Laura Martínez"
                    className="w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-sm text-zinc-100 backdrop-blur-md transition-all placeholder:text-zinc-500 focus:border-indigo-400/60 focus:bg-zinc-900/90 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={handleChange}
                    placeholder="nombre@empresa.com"
                    className="w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-sm text-zinc-100 backdrop-blur-md transition-all placeholder:text-zinc-500 focus:border-indigo-400/60 focus:bg-zinc-900/90 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-asunto"
                  className="mb-2 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                >
                  Asunto
                </label>
                <input
                  id="contact-asunto"
                  name="asunto"
                  type="text"
                  required
                  value={formValues.asunto}
                  onChange={handleChange}
                  placeholder="Propuesta técnica, vacante Full Stack o consultoría"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-sm text-zinc-100 backdrop-blur-md transition-all placeholder:text-zinc-500 focus:border-indigo-400/60 focus:bg-zinc-900/90 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-mensaje"
                  className="mb-2 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  value={formValues.mensaje}
                  onChange={handleChange}
                  placeholder="Cuéntame sobre el proyecto, el equipo o los requerimientos técnicos..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-sm text-zinc-100 backdrop-blur-md transition-all placeholder:text-zinc-500 focus:border-indigo-400/60 focus:bg-zinc-900/90 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-400 hover:shadow-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Enviando mensaje...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar Mensaje</span>
                    </>
                  )}
                </motion.button>

                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.p
                      key="sent"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>¡Mensaje enviado con éxito!</span>
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="inline-flex items-center gap-2 text-sm font-medium text-red-400"
                    >
                      <span aria-hidden="true">⚠️</span>
                      <span>Hubo un error. Intenta de nuevo.</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
