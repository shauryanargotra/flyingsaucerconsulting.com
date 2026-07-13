import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://flyingsaucerconsulting.com";
  return [
    { url: `${base}/`, priority: 1, changeFrequency: "monthly" },
    { url: `${base}/capabilities/`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/case-studies/`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/contact/`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${base}/privacy/`, priority: 0.3, changeFrequency: "yearly" },
  ];
}
