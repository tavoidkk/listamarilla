import Image from "next/image";
import Link from "next/link";

const PRODUCT = [
  { label: "Funciones", href: "/#features" },
  { label: "Cómo funciona", href: "/#how-it-works" },
  { label: "Precio", href: "/#pricing" },
  { label: "Solicitar", href: "/solicitar" },
];

const LEGAL = [
  { label: "Términos", href: "/terminos" },
  { label: "Privacidad", href: "/privacidad" },
  { label: "Iniciar sesión", href: "/login" },
];

export function MarketingFooter() {
  return (
    <footer className="mk-footer">
      <div className="mk-shell">
        <div className="mk-footer-top">
          <div className="mk-footer-brand">
            <Link href="/" className="mk-brand" aria-label="LISTAMARILLA, inicio">
              <span className="mk-brand-mark" aria-hidden="true">
                <Image src="/icons/icon.png" alt="" width={1000} height={1000} sizes="32px" />
              </span>
              <span className="mk-brand-word">LISTAMARILLA</span>
            </Link>
            <p>El directorio de servicios de tu edificio, en el teléfono de cada vecino.</p>
          </div>

          <FooterColumn title="Producto" links={PRODUCT} />
          <FooterColumn title="Legal" links={LEGAL} />

          <div>
            <p className="mk-footer-heading">Contacto</p>
            <ul className="mk-footer-list">
              <li>
                <a href="mailto:info@paginas-amarillas.app">info@paginas-amarillas.app</a>
              </li>
              <li>
                <span className="mk-footer-note">Soporte de 9am a 6pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mk-wordmark" aria-hidden="true">
        LISTAMARILLA
      </div>

      <div className="mk-shell">
        <div className="mk-footer-base">
          <p>© {new Date().getFullYear()} LISTAMARILLA. Todos los derechos reservados.</p>
          <p>Hecho para juntas de condominio</p>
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
      <p className="mk-footer-heading">{title}</p>
      <ul className="mk-footer-list">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
