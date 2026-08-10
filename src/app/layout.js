import "./globals.css";

export const metadata = {
  title: "AstraForge — Premium Digital Product Studio",
  description:
    "AstraForge is a premium digital product studio building high-performance websites, SaaS platforms, and immersive web experiences for ambitious brands and startups.",
  metadataBase: new URL("https://www.astraforge.cloud"),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "AstraForge",
  url: "https://www.astraforge.cloud",
  logo: "https://res.cloudinary.com/dyujh79rz/image/upload/v1786337553/ChatGPT_Image_Jul_21_2026_09_12_29_PM_dzfnbu.png",
  image:
    "https://res.cloudinary.com/dyujh79rz/image/upload/v1786337553/ChatGPT_Image_Jul_21_2026_09_12_29_PM_dzfnbu.png",
  description:
    "AstraForge is a premium digital product studio building high-performance websites, SaaS platforms, and immersive web experiences for ambitious brands and startups.",
  email: "rohit@astraforge.cloud",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  sameAs: ["https://x.com/astraforge_2025"],
  areaServed: "Worldwide",
  serviceType: [
    "Web Development",
    "SaaS Platform Development",
    "Ecommerce Development",
    "Custom Admin Dashboard / CMS Development",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}