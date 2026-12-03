import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, QrCode as QrCodeIcon, Search, ShieldCheck, Star } from "lucide-react";
import { MarketingHeader } from "@/components/brand/MarketingHeader";
import { MarketingFooter } from "@/components/brand/MarketingFooter";
import { CategoryMarquee } from "@/components/marketing/CategoryMarquee";
import { LandingMotion } from "@/components/marketing/LandingMotion";
import { QrCode } from "@/components/marketing/QrCode";
import "./landing.css";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://listamarilla.vercel.app").replace(
  /\/+$/,
  "",
);
const REQUEST_URL = `${APP_URL}/solicitar`;

export const metadata: Metadata = {
  title: "LISTAMARILLA | El directorio de servicios de tu edificio",
  description:
    "Plomeros, electricistas y oficios recomendados por tus vecinos. Un directorio privado para tu condominio, con calificaciones y QR para el lobby.",
  alternates: { canonical: `${APP_URL}/` },
  openGraph: {
    title: "LISTAMARILLA | El directorio de servicios de tu edificio",
    description:
      "Plomeros, electricistas y oficios recomendados por tus vecinos. Un directorio privado para tu condominio.",
    type: "website",
    locale: "es_VE",
    url: `${APP_URL}/`,
  },
};

const CATEGORIES = [
  "Plomería",
  "Electricidad",
  "Carpintería",
  "Limpieza",
  "Pintura",
  "Refrigeración",
];

const FEATURES = [
  {
    title: "Directorio por categoría",
    copy: "Cada oficio en su lugar. Sin buscar entre cientos de mensajes.",
    icon: Search,
  },
  {
    title: "Solo vecinos",
    copy: "El código del edificio protege los aportes y las calificaciones.",
    icon: ShieldCheck,
  },
  {
    title: "Calificaciones",
    copy: "Lo que funcionó para un vecino, funciona para el siguiente.",
    icon: Star,
  },
  {
    title: "QR en el lobby",
    copy: "Un escaneo y el directorio está en el teléfono.",
    icon: QrCodeIcon,
  },
];

const STEPS = [
  {
    title: "Configura tu edificio",
    copy: "Nombre, logo, colores y código de seguridad desde el panel de la junta.",
    tone: "paper",
  },
  {
    title: "Imprime el QR",
    copy: "Ponlo en el lobby, el ascensor o compártelo por WhatsApp.",
    tone: "accent",
  },
  {
    title: "Los vecinos entran",
    copy: "Consultan por categoría, escriben por WhatsApp y califican al prestador.",
    tone: "ink",
  },
];

const BENEFITS = [
  "Portal para vecinos, instalable en el teléfono",
  "Panel de administración para la junta",
  "Categorías personalizables",
  "Calificaciones y reseñas anónimas",
  "QR imprimible para el lobby",
  "Logo y colores del edificio",
  "Soporte por email y respaldos",
];

const FAQS: [string, string][] = [
  [
    "¿Los vecinos tienen que descargar una app?",
    "No. Funciona en el navegador del teléfono como una PWA. Pueden agregarla a su pantalla de inicio, pero no es obligatorio.",
  ],
  [
    "¿Cómo evitan que externos agreguen contactos falsos?",
    "La junta define un código de seguridad que solo comparte con residentes verificados. Sin ese código nadie puede agregar ni modificar contactos.",
  ],
  [
    "¿Qué pasa si un vecino se muda?",
    "El contacto permanece en el directorio, pero el vecino deja de poder votar o agregar. La junta puede suspenderlo o eliminarlo desde el panel.",
  ],
  [
    "¿Puedo cambiar los colores y el logo?",
    "Sí. Desde el panel de administración puedes subir el logo del edificio y cambiar la paleta. Los cambios se ven al instante en el portal.",
  ],
  [
    "¿Y si quiero dejar de usar el servicio?",
    "Cancelas cuando quieras. Tus datos quedan disponibles para exportar y el portal de vecinos deja de estar accesible.",
  ],
];

export default function MarketingHome() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <div className="lp">
      <a className="mk-skip" href="#main-content">
        Saltar al contenido
      </a>

      <MarketingHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="lp-hero" aria-labelledby="hero-title">
          <div className="lp-shell lp-hero-grid">
            <div className="lp-hero-copy">
              <p className="lp-kicker">Directorio de servicios para condominios</p>
              <h1 id="hero-title" className="lp-display">
                La ayuda de tu edificio, en un solo lugar.
              </h1>
              <p className="lp-lead">
                Plomeros, electricistas y oficios recomendados por tus vecinos. Consulta, califica y
                comparte desde el teléfono, sin descargar nada.
              </p>

              <div className="lp-actions">
                <Link href="/solicitar" className="lp-btn lp-btn--solid">
                  Solicitar mi edificio
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
                <a href="#how-it-works" className="lp-btn">
                  Ver cómo funciona
                </a>
              </div>

              <dl className="lp-facts">
                <div>
                  <dt>Precio</dt>
                  <dd>$100 al año</dd>
                </div>
                <div>
                  <dt>Instalación</dt>
                  <dd>Una tarde</dd>
                </div>
                <div>
                  <dt>Cuentas de vecinos</dt>
                  <dd>Ninguna</dd>
                </div>
              </dl>
            </div>

            <aside className="lp-index" aria-label="Ejemplo del índice de servicios de un edificio">
              <div className="lp-index-head">
                <span>LISTAMARILLA</span>
                <span>Índice del edificio</span>
              </div>
              <ul className="lp-index-list">
                {CATEGORIES.map((category, index) => (
                  <li className="lp-index-row" key={category}>
                    <span className="lp-index-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="lp-index-name">{category}</span>
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </li>
                ))}
              </ul>
              <div className="lp-index-foot">
                <QrCode
                  value={REQUEST_URL}
                  label="Código QR para solicitar el directorio de tu edificio"
                  className="lp-qr"
                />
                <div>
                  <p className="lp-index-foot-label">Escanea y solicita</p>
                  <p className="lp-index-foot-copy">Tu edificio, en una tarde.</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <CategoryMarquee />

        {/* Problema */}
        <section className="lp-section lp-problem" aria-labelledby="problem-title">
          <div className="lp-shell lp-problem-grid">
            <p className="lp-kicker">El problema</p>
            <div>
              <h2 id="problem-title" className="lp-h2" data-reveal>
                El grupo del edificio no es un directorio.
              </h2>
              <p className="lp-body" data-reveal>
                Los contactos se pierden entre mensajes. Una buena recomendación no debería depender
                de quién preguntó primero.
              </p>
            </div>
          </div>
        </section>

        {/* Funciones */}
        <section className="lp-section lp-features" id="features" aria-labelledby="features-title">
          <div className="lp-shell">
            <div className="lp-section-head">
              <p className="lp-kicker">Lo que hace</p>
              <div>
                <h2 id="features-title" className="lp-h2" data-reveal>
                  Cuatro cosas. Bien hechas.
                </h2>
              </div>
            </div>

            <div className="lp-feature-grid">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article className="lp-feature" key={feature.title} data-reveal>
                    <div className="lp-feature-top">
                      <span className="lp-feature-index">{String(index + 1).padStart(2, "0")}</span>
                      <Icon aria-hidden="true" size={22} strokeWidth={1.5} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section className="lp-section lp-how" id="how-it-works" aria-labelledby="how-title">
          <div className="lp-shell">
            <div className="lp-section-head">
              <p className="lp-kicker">Cómo funciona</p>
              <div>
                <h2 id="how-title" className="lp-h2" data-reveal>
                  Tres pasos. Una tarde.
                </h2>
              </div>
            </div>

            <div className="lp-how-progress" aria-hidden="true">
              <span data-how-progress />
            </div>

            <div className="lp-steps">
              {STEPS.map((step, index) => (
                <article className={`lp-step lp-step--${step.tone}`} key={step.title} data-reveal>
                  <span className="lp-step-num">{String(index + 1).padStart(2, "0")}</span>
                  <div className="lp-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                  <span className="lp-step-mark" aria-hidden="true">
                    {index === 0 ? "EDIFICIO" : index === 1 ? "QR" : "VECINOS"}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Precio */}
        <section className="lp-section lp-pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="lp-shell lp-pricing-grid">
            <div className="lp-pricing-intro">
              <p className="lp-kicker">Precio</p>
              <h2 id="pricing-title" className="lp-h2" data-reveal>
                Un precio. Todo incluido.
              </h2>
              <p className="lp-body" data-reveal>
                Lo que necesita tu edificio para tener su propio directorio de confianza.
              </p>
              <p className="lp-note" data-reveal>
                Equivale a $8.33 al mes.
              </p>
            </div>

            <div className="lp-price" data-reveal>
              <div className="lp-price-top">
                <p className="lp-price-plan">Plan edificio</p>
                <p className="lp-price-amount">
                  <span>$100</span>
                  <span className="lp-price-unit">USD por edificio, al año</span>
                </p>
              </div>

              <ul className="lp-price-benefits">
                {BENEFITS.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <div className="lp-price-action">
                <Link href="/solicitar" className="lp-btn lp-btn--solid lp-btn--block">
                  Solicitar mi edificio
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
                <p className="lp-note">Pago anual. Sin contratos.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Preguntas */}
        <section className="lp-section lp-faq" id="faq" aria-labelledby="faq-title">
          <div className="lp-shell lp-faq-grid">
            <div>
              <p className="lp-kicker">Preguntas</p>
              <h2 id="faq-title" className="lp-h2" data-reveal>
                Lo que preguntan las juntas.
              </h2>
            </div>

            <div className="lp-faq-list">
              {FAQS.map(([question, answer]) => (
                <details key={question} data-reveal>
                  <summary>
                    <span className="lp-plus" aria-hidden="true" />
                    <span>{question}</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="lp-final" aria-labelledby="final-title">
          <div className="lp-shell lp-final-grid">
            <div>
              <h2 id="final-title" className="lp-final-title" data-reveal>
                Tu edificio, en una tarde.
              </h2>
              <p className="lp-final-copy" data-reveal>
                Solicita el directorio y lo dejamos listo para el lobby.
              </p>
            </div>
            <div className="lp-final-action">
              <Link href="/solicitar" className="lp-btn lp-btn--solid">
                Solicitar mi edificio
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
      <LandingMotion />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
