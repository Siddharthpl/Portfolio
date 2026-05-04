import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import VapiVoiceAgent from "./components/VapiVoiceAgent";

export const metadata: Metadata = {
  metadataBase: new URL("https://siddharth-pundir.vercel.app"),
  title: "Siddharth | SOFTWARE DEVELOPER",
  description:
    "Siddharth | Software Developer specializing in high-performance web applications and innovative solutions. Explore my portfolio showcasing expertise in full-stack development, UI/UX design, and cutting-edge technologies.",
  keywords: [
    "Siddharth Pundir",
    "Full Stack Developer",
    "Igniter",
    "Portfolio",
    "Web Development",
    "Software architect",
    "Tech Innovator",
    "Creative Coder",
    "Problem Solver",
    "Software Solutions",
  ],
  authors: [{ name: "Siddharth Pundir" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Siddharth | SOFTWARE DEVELOPER",
    description:
      "Professional Software Developer specializing in high-performance web applications and innovative solutions.",
    images: [{ url: "/Assets/projects/collatask.png" }],
  },
  icons: {
    icon: [
      { url: "/Assets/images/sidlogo.png", type: "image/png" },
      { url: "/Assets/images/sidlogo.png", sizes: "32x32", type: "image/png" },
      { url: "/Assets/images/sidlogo.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/Assets/images/sidlogo.png",
    apple: "/Assets/images/sidlogo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Space+Grotesk:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          rel="stylesheet"
        />
        <link
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID ?? ""}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID ?? ""}', { anonymize_ip: true });`}
        </Script>

        <Script id="gtm-init" strategy="beforeInteractive">
          {`(function (w, d, s, l, i) {
            w[l] = w[l] || []; w[l].push({
              'gtm.start':
                new Date().getTime(), event: 'gtm.js'
            }); var f = d.getElementsByTagName(s)[0],
              j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
          })(window, document, 'script', 'dataLayer', 'GTM-TLNG322R');`}
        </Script>
        <VapiVoiceAgent />
        {children}
      </body>
    </html>
  );
}
