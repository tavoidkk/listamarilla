import Image from "next/image";
import { ArrowLeft, Check, MessageCircle, Search, Star } from "lucide-react";
import { ServiceGlyph } from "./LandingVectors";

export function DirectoryPhone({ variant, scene }: { variant: "hero" | "story"; scene?: number }) {
  const story = variant === "story";
  return (
    <div
      className={`landing-phone landing-phone-${variant}${scene === undefined ? "" : ` landing-phone-scene-${scene}`}`}
      aria-hidden="true"
    >
      <div className="landing-phone-inner">
        <div className="landing-phone-status">
          <span>9:41</span>
          <span className="landing-phone-status-bars">●●●</span>
        </div>
        <div className="landing-phone-island" />
        <div className="landing-phone-content">
          <div className="landing-phone-screen landing-phone-home">
            <div className="landing-phone-building">
              <div className="landing-phone-logo">
                <Image src="/icons/icon.png" alt="" width={40} height={40} />
              </div>
              <span>Colina Del Este</span>
              <small>Directorio de servicios</small>
            </div>
            <div className="landing-phone-search">
              <Search size={13} /> Buscar un servicio
            </div>
            <p className="landing-phone-heading">¿Qué necesitas hoy?</p>
            <div className="landing-phone-categories">
              <div className="landing-category-water">
                <ServiceGlyph name="water" />
                <span>Plomería</span>
              </div>
              <div>
                <ServiceGlyph name="electric" />
                <span>Electricidad</span>
              </div>
              <div>
                <ServiceGlyph name="wood" />
                <span>Carpintería</span>
              </div>
              <div>
                <ServiceGlyph name="clean" />
                <span>Limpieza</span>
              </div>
            </div>
            <svg className="landing-phone-tap" viewBox="0 0 80 80" fill="none" aria-hidden="true">
              <circle className="landing-tap-outer" cx="40" cy="40" r="29" />
              <circle className="landing-tap-inner" cx="40" cy="40" r="16" />
              <circle cx="40" cy="40" r="5" fill="currentColor" stroke="none" />
            </svg>
            <div className="landing-phone-tip">
              <Star size={14} fill="currentColor" /> Contactos recomendados por vecinos
            </div>
          </div>
          {story && (
            <>
              <div className="landing-phone-screen landing-phone-list">
                <div className="landing-phone-back">
                  <ArrowLeft size={15} /> Directorio
                </div>
                <div className="landing-list-header">
                  <p className="landing-phone-kicker">CATEGORÍA</p>
                  <h4>Plomería</h4>
                  <p className="landing-phone-muted">Prestadores recomendados por vecinos</p>
                </div>
                <div className="landing-provider landing-provider-selected">
                  <span>JM</span>
                  <div>
                    <strong>Juan Martínez</strong>
                    <small>Plomería general</small>
                  </div>
                  <b>★ 4.9</b>
                </div>
                <div className="landing-provider">
                  <span>CR</span>
                  <div>
                    <strong>Carlos Rojas</strong>
                    <small>Reparaciones</small>
                  </div>
                  <b>★ 4.8</b>
                </div>
                <div className="landing-provider">
                  <span>LG</span>
                  <div>
                    <strong>Luis Gómez</strong>
                    <small>Instalaciones</small>
                  </div>
                  <b>★ 4.7</b>
                </div>
              </div>
              <div className="landing-phone-screen landing-phone-profile">
                <div className="landing-phone-back">
                  <ArrowLeft size={15} /> Plomería
                </div>
                <div className="landing-profile-avatar">JM</div>
                <h4>Juan Martínez</h4>
                <p className="landing-phone-muted">Plomería general · Colina Del Este</p>
                <div className="landing-profile-rating">
                  <Star size={15} fill="currentColor" /> 4.9 <span>Calificado por vecinos</span>
                </div>
                <div className="landing-profile-detail">
                  <strong>Servicios</strong>
                  <p>Reparaciones, instalaciones y mantenimiento.</p>
                </div>
                <div className="landing-profile-detail">
                  <strong>Opiniones de vecinos</strong>
                  <p>“Excelente servicio y muy puntual.”</p>
                </div>
                <div className="landing-profile-action">
                  <MessageCircle size={15} /> Contactar por WhatsApp
                </div>
              </div>
              <div className="landing-phone-screen landing-phone-message">
                <div className="landing-phone-back">
                  <ArrowLeft size={15} /> Juan Martínez
                </div>
                <div className="landing-chat">
                  <p className="landing-message-text">
                    Hola, vi tu contacto en el directorio de Colina Del Este. Necesito ayuda con una
                    reparación de plomería.
                  </p>
                  <small>
                    Mensaje de ejemplo <Check size={12} />
                  </small>
                </div>
                <div className="landing-message-compose">
                  Escribe un mensaje <MessageCircle size={15} />
                </div>
              </div>
            </>
          )}
        </div>
        <div className="landing-phone-homebar" />
      </div>
    </div>
  );
}
