import React from "react";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/products/ProductDetailView";
import {
  allProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  buildProductSeo,
  resolveAbsoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return allProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: `Product Not Found | ${SITE_NAME}`,
      robots: { index: false, follow: false },
    };
  }

  const { title, description } = buildProductSeo(product);
  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const imageUrl = resolveAbsoluteUrl(product.image);

  return {
    title,
    description,
    alternates: {
      canonical: productUrl,
    },
    openGraph: {
      title,
      description,
      url: productUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: imageUrl,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 3);
  const { description } = buildProductSeo(product);
  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const imageUrl = resolveAbsoluteUrl(product.image);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description,
        image: imageUrl,
        category: product.categoryLabel,
        sku: product.id.toUpperCase(),
        ...(product.subLabel ? { model: product.subLabel } : {}),
        brand: {
          "@type": "Brand",
          name: SITE_NAME,
        },
        manufacturer: { "@id": ORGANIZATION_ID },
        url: productUrl,
      },
      buildOrganizationSchema(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${SITE_URL}/products`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: productUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLd),
        }}
      />
      <ProductDetailView product={product} relatedProducts={relatedProducts} />
    </>
  );
}
