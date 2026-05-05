import type { Metadata } from "next";
import Script from "next/script";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mirai — IT Services Company in Hyderabad | Managed IT Services Provider India",
  description:
    "Mirai is a leading IT infrastructure solutions company in Hyderabad, providing best IT support services, cloud solutions, cybersecurity, network setup, and IT AMC services for businesses across India.",
  keywords: [
    "IT services company in Hyderabad",
    "Managed IT services provider India",
    "Best IT support services for businesses",
    "IT infrastructure solutions company",
    "IT AMC services Hyderabad",
    "IT support for small business India",
    "Business IT solutions provider",
    "Cloud solutions company in India",
    "Cybersecurity services company India",
    "Network setup services Hyderabad",
    "CCTV installation services Hyderabad",
  ],
  openGraph: {
    title: "Mirai — Smart IT Solutions | IT Infrastructure & Support",
    description:
      "Premium IT services in Hyderabad. Cloud migration, cybersecurity, networking, and IT AMC solutions for modern businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N68TZXRV');`,
          }}
        />
        {/* End Google Tag Manager */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N68TZXRV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
