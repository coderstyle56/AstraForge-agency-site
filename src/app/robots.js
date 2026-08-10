export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://www.astraforge.cloud/sitemap.xml",
    host: "https://www.astraforge.cloud",
  };
}