import Link from "next/link";
import { ArrowRight, Check, ChevronDown, QrCode, ShieldCheck, Star } from "lucide-react";
import { MarketingHeader } from "@/components/brand/MarketingHeader";
import { MarketingFooter } from "@/components/brand/MarketingFooter";
import { LandingMotion } from "@/components/marketing/LandingMotion";
import { DirectoryPhone } from "@/components/marketing/DirectoryPhone";
import {
  FeatureGlyph,
  FinalConstellation,
  HeroRoute,
  SectionRoute,
} from "@/components/marketing/LandingVectors";
import "./landing.css";
import "./landing-motion.css";

const buildings = [
  "Edificio Colina Del Este",
  "Torre Humboldt",
  "Residencias El Parque",
  "Conjunto Los Pinos",
  "Mirador de Valle Arriba",
  "Paseo Altamira",
];
const features = [
  [
    "Encuentra al instante",
    "Vecinos consultan por categoría con un par de toques. Plomería, electricidad, limpieza — todo a un click.",
  ],
  [
    "Solo residentes",
    "Un código de seguridad del edificio impide que personas ajenas agreguen contactos. Solo los vecinos pueden votar.",
  ],
  [
    "Calidad transparente",
    "Calificaciones anónimas para saber quién es bueno. Un vecino puede ver antes de llamar.",
  ],
];
const journey = [
  [
    "Elige un servicio",
    "Abre el directorio de tu edificio y encuentra la categoría que necesitas. Sin buscar entre chats antiguos.",
  ],
  [
    "Compara prestadores",
    "Consulta los contactos que han compartido los vecinos y revisa sus calificaciones.",
  ],
  ["Revisa el perfil", "Mira los detalles y las reseñas antes de decidir a quién contactar."],
  [
    "Escribe por WhatsApp",
    "Prepara un mensaje para el prestador. Esta vista es una demostración; no envía nada.",
  ],
];
const setup = [
  [
    "La Junta crea el edificio",
    "Configuras tu edificio, personalizas el branding (color, logo, imagen) y defines un código de seguridad para los vecinos.",
  ],
  [
    "Imprimen el QR",
    "Generan un QR único para el edificio. Lo imprimen y lo pegan en el lobby, el ascensor o lo comparten por WhatsApp.",
  ],
  [
    "Los vecinos escanean y listo",
    "Aceptan el aviso, ven contactos por categoría y califican al que usaron. Funciona en el navegador y pueden añadirlo a su pantalla principal.",
  ],
];
const benefits = [
  "Portal para vecinos, instalable en su pantalla principal",
  "Panel de administración para la Junta",
  "Categorías personalizables",
  "Calificaciones y reseñas",
  "QR imprimible para el lobby",
  "Branding personalizado (colores, logo)",
  "Soporte por email y backups",
];
const faqs = [
  [
    "¿Los vecinos tienen que descargar una app?",
    "No. Funciona directamente en el navegador del teléfono como una PWA. Los vecinos pueden agregarla a su pantalla de inicio con un click, pero no es obligatorio.",
  ],
  [
    "¿Cómo evitan que externos agreguen contactos falsos?",
    "La Junta define un código de seguridad que solo se comparte con los residentes verificados. Sin ese código nadie puede agregar ni modificar contactos, pero sí pueden verlos.",
  ],
  [
    "¿Qué pasa si un vecino se muda?",
    "El contacto queda en el directorio pero el vecino ya no puede votar ni agregar. La Junta puede suspender o eliminar miembros desde el panel.",
  ],
  [
    "¿Puedo cambiar los colores y el logo?",
    "Sí. Desde el panel de administración puedes subir el logo del edificio, cambiar la paleta de colores y la imagen de fondo. Los cambios se ven al instante en el portal de vecinos.",
  ],
  [
    "¿Y si quiero dejar de usar el servicio?",
    "Cancelas cuando quieras. Tus datos quedan disponibles para exportar y el portal de vecinos deja de estar accesible. Sin cláusulas de permanencia.",
  ],
];

export default function MarketingHome() {
  return (
    <div className="landing">
      <a className="landing-skip" href="#main-content">
        Saltar al contenido
      </a>
      <MarketingHeader />
      <main id="main-content">
        <section className="landing-hero" aria-labelledby="hero-title">
          <div className="landing-shell landing-hero-grid">
            <div className="landing-hero-copy">
              <p className="landing-overline">EL DIRECTORIO DE TU EDIFICIO</p>
              <h1 id="hero-title" className="landing-display">
                Tu edificio tiene un <span>directorio.</span> Tus vecinos{" "}
                <em>ya lo están usando.</em>
              </h1>
              <p className="landing-lead">
                Una PWA simple donde tu condominio publica los prestadores de servicios de
                confianza. Los vecinos consultan y califican. Pueden agregar el directorio de su
                edificio a la pantalla principal, sin crear una cuenta.
              </p>
              <div className="landing-actions">
                <Link className="landing-button landing-button-primary" href="/solicitar">
                  Solicitar mi edificio <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a className="landing-text-link" href="#how-it-works">
                  Ver cómo funciona <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="landing-hero-note">
                <Check size={16} aria-hidden="true" /> Instalación en 5 minutos{" "}
                <span aria-hidden="true">·</span> $100 al año, todo incluido
              </p>
            </div>
            <div
              className="landing-hero-visual"
              aria-label="Vista demostrativa del directorio móvil"
            >
              <HeroRoute />
              <div className="landing-hero-phone">
                <DirectoryPhone variant="hero" />
              </div>
              <div className="landing-floating-note">
                <Star size={17} fill="currentColor" aria-hidden="true" />
                <span>Recomendado por vecinos</span>
              </div>
              <p className="landing-demo-label">Vista ilustrativa del producto</p>
            </div>
          </div>
        </section>
        <section className="landing-trust" aria-label="Edificios que ya usan LISTAMARILLA">
          <div className="landing-shell">
            <p>Edificios que ya organizan sus contactos con LISTAMARILLA</p>
            <div className="landing-trust-list">
              {buildings.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
          <SectionRoute />
        </section>
        <section
          className="landing-section landing-features"
          id="features"
          aria-labelledby="features-title"
        >
          <div className="landing-shell">
            <div className="landing-section-head" data-landing-reveal>
              <p className="landing-overline">PENSADO PARA LA VIDA EN COMUNIDAD</p>
              <h2 id="features-title">
                Menos preguntas en el chat. <span>Mejores respuestas para todos.</span>
              </h2>
              <p>Un lugar compartido para encontrar ayuda de confianza cuando hace falta.</p>
            </div>
            <div className="landing-feature-grid">
              {features.map(([title, copy], index) => (
                <article className="landing-feature" key={title}>
                  <FeatureGlyph index={index} />
                  <span className="landing-feature-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
          <SectionRoute />
        </section>
        <section
          className="landing-section landing-story"
          id="how-it-works"
          aria-labelledby="story-title"
        >
          <div className="landing-shell">
            <div className="landing-section-head" data-landing-reveal>
              <p className="landing-overline">ASÍ LO VIVE UN VECINO</p>
              <h2 id="story-title">
                Del problema al contacto, <span>en pocos pasos.</span>
              </h2>
              <p>
                Recorre una demostración del directorio: encuentra un servicio, compara opciones y
                contacta al prestador.
              </p>
            </div>
            <div className="landing-story-grid">
              <div className="landing-story-steps">
                {journey.map(([title, copy], index) => (
                  <article className="landing-story-step" data-story-step={index} key={title}>
                    <span className="landing-step-index">0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                    <div className="landing-step-demo">
                      <DirectoryPhone variant="story" scene={index} />
                      <p className="landing-demo-label">Demostración visual · sin contacto real</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="landing-story-visual">
                <DirectoryPhone variant="story" />
                <div className="landing-story-progress" aria-hidden="true">
                  {journey.map((_, index) => (
                    <span key={index} data-progress-step={index} />
                  ))}
                </div>
                <p className="landing-demo-label">Demostración visual · sin contacto real</p>
              </div>
            </div>
            <div className="landing-setup">
              <div className="landing-setup-intro" data-landing-reveal>
                <QrCode size={27} aria-hidden="true" />
                <h3>De cero a funcionando en una tarde.</h3>
                <p>Tres pasos simples para que tu condominio tenga su propio directorio digital.</p>
              </div>
              <div className="landing-setup-list">
                {setup.map(([title, copy], index) => (
                  <article key={title} data-landing-reveal>
                    <span>0{index + 1}</span>
                    <h4>{title}</h4>
                    <p>{copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <SectionRoute />
        </section>
        <section
          className="landing-section landing-pricing"
          id="pricing"
          aria-labelledby="pricing-title"
        >
          <div className="landing-shell landing-pricing-grid">
            <div className="landing-pricing-intro" data-landing-reveal>
              <p className="landing-overline">PRECIO CLARO</p>
              <h2 id="pricing-title">
                Un precio simple. <span>Sin sorpresas.</span>
              </h2>
              <p>
                Todo lo que necesita tu edificio para compartir contactos de confianza. Equivale a
                $8.33 al mes. Menos que una cuota de mantenimiento.
              </p>
              <div className="landing-pricing-mark">
                <ShieldCheck size={23} aria-hidden="true" /> Para juntas de condominio y sus vecinos
              </div>
            </div>
            <div className="landing-price-panel" data-landing-reveal>
              <div className="landing-price-top">
                <p>Plan edificio</p>
                <p>
                  <strong>$100</strong>
                  <span>/año</span>
                </p>
              </div>
              <ul>
                {benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check size={18} aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link
                className="landing-button landing-button-primary landing-price-button"
                href="/solicitar"
              >
                Empezar ahora <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <p className="landing-price-foot">
                Pago anual. Sin contratos. Cancela cuando quieras.
              </p>
            </div>
          </div>
          <SectionRoute />
        </section>
        <section className="landing-section landing-faq" id="faq" aria-labelledby="faq-title">
          <div className="landing-shell landing-faq-grid">
            <div data-landing-reveal>
              <p className="landing-overline">PREGUNTAS FRECUENTES</p>
              <h2 id="faq-title">Lo que suelen preguntar las juntas.</h2>
              <p>Respuestas claras a las dudas más comunes antes de empezar.</p>
            </div>
            <div className="landing-faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <SectionRoute />
        </section>
        <section className="landing-final" aria-labelledby="final-title">
          <div className="landing-shell landing-final-inner">
            <div className="landing-final-copy" data-landing-reveal>
              <p className="landing-overline">EMPECEMOS</p>
              <h2 id="final-title">Tu edificio en 5 minutos.</h2>
              <p>
                Una sola decisión para transformar cómo tu edificio encuentra prestadores de
                servicios.
              </p>
              <Link className="landing-button landing-button-primary" href="/solicitar">
                Solicitar mi edificio <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <span className="landing-final-hint">Mueve el cursor y explora la conexión</span>
            </div>
            <FinalConstellation />
          </div>
          <SectionRoute />
        </section>
      </main>
      <MarketingFooter />
      <LandingMotion />
    </div>
  );
}
