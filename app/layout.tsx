import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consultez en ligne un médecin et recevez un diagnostic personnalisé | Charles",
  description:
    "Consultation en ligne en moins de 24h et 7j/7 avec des médecins spécialistes en sexologie, fertilité, troubles du sommeil et chute de cheveux.",
  openGraph: { locale: "fr_FR", type: "website", siteName: "Charles" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
