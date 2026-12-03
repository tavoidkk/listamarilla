import { ArrowUpRight } from "lucide-react";
import { MarketingHeader } from "@/components/brand/MarketingHeader";
import { MarketingFooter } from "@/components/brand/MarketingFooter";

export default function SolicitarPage() {
  async function handleSubmit(formData: FormData) {
    "use server";
    console.warn("Solicitud recibida", Object.fromEntries(formData));
  }

  return (
    <div className="flex min-h-screen flex-col">
      <MarketingHeader />
      <main className="mk-page">
        <div className="mk-shell mk-page-grid">
          <div>
            <p className="mk-kicker">Solicitud</p>
            <h1 className="mk-page-title">Solicita tu edificio</h1>
            <p className="mk-page-lead">
              Déjanos tus datos y te contactamos para dejar el directorio listo en una tarde.
            </p>

            <ul className="mk-page-list">
              <li>Sin cuentas para los vecinos</li>
              <li>QR listo para el lobby</li>
              <li>Logo y colores del edificio</li>
            </ul>
            <p className="mk-page-note">$100 USD por edificio, al año. Sin contratos.</p>
          </div>

          <form action={handleSubmit} className="mk-panel mk-form">
            <div className="mk-field">
              <label className="mk-label" htmlFor="edificio">
                Nombre del edificio
              </label>
              <input
                className="mk-input"
                id="edificio"
                name="edificio"
                autoComplete="organization"
                placeholder="Edificio Colina Del Este"
                required
              />
            </div>

            <div className="mk-field">
              <label className="mk-label" htmlFor="admin">
                Tu nombre
              </label>
              <input
                className="mk-input"
                id="admin"
                name="admin"
                autoComplete="name"
                placeholder="Miembro de la junta"
                required
              />
            </div>

            <div className="mk-field">
              <label className="mk-label" htmlFor="email">
                Email de contacto
              </label>
              <input
                className="mk-input"
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="admin@edificio.com"
                required
              />
            </div>

            <div className="mk-field">
              <label className="mk-label" htmlFor="telefono">
                Teléfono
              </label>
              <input
                className="mk-input"
                id="telefono"
                name="telefono"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+58 412 123 4567"
                required
              />
            </div>

            <button type="submit" className="mk-btn mk-btn--solid mk-btn--block">
              Enviar solicitud
              <ArrowUpRight aria-hidden="true" size={15} />
            </button>

            <p className="mk-form-note">
              Al enviar aceptas que te contactemos por los medios indicados.
            </p>
          </form>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
