"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, LogOut, Menu, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { resolvePostLoginDestination } from "@/app/(marketing)/login/actions";

const NAV_LINKS = [
  { href: "#features", label: "Funciones" },
  { href: "#how-it-works", label: "Cómo funciona" },
  { href: "#pricing", label: "Precio" },
  { href: "#faq", label: "Preguntas" },
];

export function MarketingHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [panelHref, setPanelHref] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (!mounted || !data?.user) return;
      setEmail(data.user.email ?? null);
      setIsOwner(data.user.app_metadata?.is_platform_owner === true);
    };

    loadUser();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const u = session?.user;
      setEmail(u?.email ?? null);
      setIsOwner(u?.app_metadata?.is_platform_owner === true);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setEmail(null);
    setIsOwner(false);
    setPanelHref(null);
    router.replace("/");
    router.refresh();
  };

  // Al estar logueado, resolver la ruta del panel (owner → /superadmin,
  // condo_admin → /o/{slug}/panel) para mostrar un acceso directo.
  useEffect(() => {
    if (!email) return;
    let cancelled = false;
    resolvePostLoginDestination()
      .then((dest) => {
        if (!cancelled) setPanelHref(dest !== "/solicitar" && dest !== "/login" ? dest : null);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [email]);

  const withHash = (href: string) => (pathname === "/" ? href : `/${href}`);

  return (
    <header className="mk-header">
      <div className="mk-header-inner">
        <Link href="/" className="mk-brand" aria-label="LISTAMARILLA, inicio">
          <span className="mk-brand-mark" aria-hidden="true">
            <Image src="/icons/icon.png" alt="" width={1000} height={1000} sizes="32px" />
          </span>
          <span className="mk-brand-word">LISTAMARILLA</span>
        </Link>

        <nav className="mk-nav" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={withHash(link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mk-actions">
          <div className="mk-actions-desktop">
            {email ? (
              <>
                {panelHref && !isOwner ? (
                  <Link href={panelHref} className="mk-link mk-link--accent">
                    Mi panel
                  </Link>
                ) : null}
                {isOwner ? (
                  <Link href="/superadmin" className="mk-link mk-link--accent">
                    Panel owner
                  </Link>
                ) : null}
                <span className="mk-email" title={email}>
                  {email}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mk-link"
                  aria-label="Cerrar sesión"
                >
                  <LogOut aria-hidden="true" size={14} />
                  <span className="mk-sr-label">Salir</span>
                </button>
              </>
            ) : (
              <Link href="/login" className="mk-link">
                Iniciar sesión
              </Link>
            )}
          </div>

          <Link href="/solicitar" className="mk-btn mk-btn--solid mk-cta">
            Solicitar
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>

          <button
            type="button"
            className="mk-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="marketing-mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>

      <nav
        id="marketing-mobile-nav"
        className="mk-mobile"
        aria-label="Principal móvil"
        hidden={!menuOpen}
      >
        <div className="mk-mobile-inner">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={withHash(link.href)} onClick={() => setMenuOpen(false)}>
              {link.label}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          ))}

          {email ? (
            <>
              {panelHref && !isOwner ? (
                <Link href={panelHref} onClick={() => setMenuOpen(false)}>
                  Mi panel
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              ) : null}
              {isOwner ? (
                <Link href="/superadmin" onClick={() => setMenuOpen(false)}>
                  Panel owner
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              ) : null}
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              Iniciar sesión
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          )}

          <Link
            href="/solicitar"
            className="mk-btn mk-btn--solid"
            onClick={() => setMenuOpen(false)}
          >
            Solicitar mi edificio
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>

          {email ? (
            <button type="button" className="mk-mobile-action" onClick={handleLogout}>
              <LogOut aria-hidden="true" size={15} />
              Cerrar sesión
            </button>
          ) : null}
        </div>
      </nav>
    </header>
  );
}
