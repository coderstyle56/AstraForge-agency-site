export default function sitemap() {
  return [
    {
      url: "https://www.astraforge.cloud/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // Add more entries here as you add pages, e.g.:
    // {
    //   url: "https://www.astraforge.cloud/portfolio",
    //   lastModified: new Date(),
    //   changeFrequency: "monthly",
    //   priority: 0.8,
    // },
  ];
}