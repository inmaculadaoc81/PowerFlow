import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import AvisoCookies from "@/components/AvisoCookies";
import Movimiento from "@/components/anim/Movimiento";
import Header from "@/components/nx/Header";
import Footer from "@/components/nx/Footer";
import WhatsApp from "@/components/nx/WhatsApp";
import Efectos from "@/components/nx/Efectos";
import { ANALYTICS_ID, MARCA, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const texto = Inter({ variable: "--font-texto", subsets: ["latin"] });
const titulo = Plus_Jakarta_Sans({ variable: "--font-titulo", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-cifra", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "./" },
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, url: SITE_URL, siteName: MARCA, locale: "es_ES", type: "website", images: [{ url: "/og-compartir.png", width: 1200, height: 630, alt: "PowerFlow: automatización con Power Automate" }] },
  twitter: { card: "summary_large_image", images: ["/og-compartir.png"] },
};

const FICHA = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: "PowerFlow Servicio Automatización Power Automate", url: `${SITE_URL}/`,
  description: "Desarrollo y automatización de procesos empresariales con Microsoft Power Automate.", telephone: "+34 623 201 011",
  address: { "@type": "PostalAddress", streetAddress: "Calle Blasco de Garay 63, Local 2", addressLocality: "Madrid", postalCode: "28015", addressRegion: "Madrid", addressCountry: "ES" },
  areaServed: "España", sameAs: ["https://maps.google.com/?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid", "https://www.instagram.com/n8n.labs/", "https://www.youtube.com/@n8nlabs_madrid"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${texto.variable} ${titulo.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {/* La presentación del principio solo se ve una vez por visita. */}
        <Script id="intro-vista" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem('nx-intro'))document.documentElement.classList.add('nx-sin-intro');else sessionStorage.setItem('nx-intro','1')}catch(e){}`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`} strategy="afterInteractive" />
        <Script id="analitica" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ANALYTICS_ID}');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FICHA) }} />
        <Movimiento>
          <Header />
          <Efectos />
          {children}
          <Footer />
          <WhatsApp />
          <AvisoCookies />
        </Movimiento>
      </body>
    </html>
  );
}
