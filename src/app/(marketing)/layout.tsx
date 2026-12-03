import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import "./marketing.css";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <div className={`marketing-root ${archivo.variable}`}>{children}</div>;
}
