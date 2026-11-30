import { allProducts } from "@/data/products";
import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const staticRoutes = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const seen = new Set();
  const productRoutes = [];

  for (const product of allProducts) {
    if (!product?.slug || seen.has(product.slug)) continue;
    seen.add(product.slug);
    productRoutes.push({
      url: `${SITE_URL}/products/${product.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  return [...staticRoutes, ...productRoutes];
}
