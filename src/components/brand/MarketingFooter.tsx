import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const PRODUCT = [
  { label: "Funciones", href: "/#features" },
  { label: "Cómo funciona", href: "/#how-it-works" },
  { label: "Precio", href: "/#pricing" },
  { label: "Solicitar demo", href: "/solicitar" },
];

const COMPANY = [
  { label: "Acerca de", href: "/#features" },
  { label: "Contacto", href: "mailto:info@paginas-amarillas.app" },
  { label: "Términos", href: "/terminos" },
  { label: "Privacidad", href: "/privacidad" },
];

export function MarketingFooter() {
  return (
    <footer className="landing-footer w-full">
      <div className="landing-footer-signature" aria-hidden="true">
        LISTAMARILLA
      </div>
      <div className="landing-footer-main site-container grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-5 sm:col-span-2 lg:col-span-1">
          <Logo size="md" />
          <p className="max-w-xs text-sm leading-relaxed text-slate-600">
            El directorio de servicios de tu edificio, en el bolsillo de cada vecino.
          </p>
        </div>
        <FooterColumn title="Producto" links={PRODUCT} />
        <FooterColumn title="Empresa" links={COMPANY} />
        <div>
          <h4 className="mb-5 text-sm font-bold text-slate-900">Contacto</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>
              <a
                href="mailto:info@paginas-amarillas.app"
                className="rounded-sm underline decoration-amber-400 underline-offset-4 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                info@paginas-amarillas.app
              </a>
            </li>
            <li>Soporte 9am-6pm</li>
          </ul>
        </div>
      </div>
      <div className="landing-footer-base border-t border-slate-200">
        <div className="site-container flex flex-col items-center justify-between gap-3 py-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} LISTAMARILLA. Todos los derechos reservados.
          </p>
          <p className="text-xs text-slate-500">Hecho para juntas de condominio</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="mb-5 text-sm font-bold text-slate-900">{title}</h4>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="rounded-sm text-sm text-slate-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
