import Link from "next/link";

export const NEXUS_URL = "https://www.nexusglobalsuministros.com/";

const quick = [
  { href: "#servicios", label: "Servicios" },
  { href: "#sobre", label: "Sobre nosotros" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Contacto" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="font-display text-2xl tracking-wide text-slate-900 dark:text-white">
              Horizonte<span className="text-brand-600">Constructora</span>
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Construcción, reformas y mantenimiento con equipo propio y compromiso de plazos.
              Sustituye este texto por la historia real de tu empresa.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Enlaces rápidos
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {quick.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Horizonte Constructora. Todos los derechos reservados.</p>
          <p>
            <Link
              href={NEXUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 underline-offset-2 transition hover:text-brand-600 hover:underline dark:text-slate-300 dark:hover:text-brand-400"
            >
              Powered by Nexus Global
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
