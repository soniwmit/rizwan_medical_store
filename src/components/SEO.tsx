import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  schemaJson?: object;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalPath = '',
  keywords = 'Rizwan Medical Store, Pharmacy Sigodi, Chemist Paliganj, Medicines Sigori, Medical Store Bihar 801110',
  schemaJson,
}) => {
  useEffect(() => {
    // Update Document Title
    document.title = `${title} | Rizwan Medical Store Sigodi`;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    // Meta Keywords
    let metaKw = document.querySelector('meta[name="keywords"]');
    if (metaKw) {
      metaKw.setAttribute('content', keywords);
    }

    // Schema JSON-LD injection
    const defaultSchema = {
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": "Rizwan Medical Store",
      "image": "https://ais-dev-pbglpj2fxtoykrg4l36fbm-618374640236.asia-east1.run.app/src/assets/images/store_front_view_1785571286882.jpg",
      "telephone": "+916200908743",
      "priceRange": "₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Chowk, Paliganj - Sigori Rd",
        "addressLocality": "Sigodi",
        "addressRegion": "Bihar",
        "postalCode": "801110",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.328,
        "longitude": 84.882
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "07:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Sunday",
          "opens": "08:00",
          "closes": "21:00"
        }
      ],
      "url": window.location.origin
    };

    const finalSchema = schemaJson || defaultSchema;

    let scriptTag = document.getElementById('json-ld-schema');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(finalSchema);

    // Scroll to top on page navigation
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title, description, canonicalPath, keywords, schemaJson]);

  return null;
};
