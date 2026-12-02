import React from "react";

export default function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bocardo.in";

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Bocardo",
    alternateName: [
      "Bocardo Food Delivery",
      "Bocardo Haldwani",
      "Bocardo India",
    ],
    description:
      "Honest food delivery at exact menu prices with no surge charges and no processing fees. Currently delivering in Haldwani.",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    inLanguage: "en-IN",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: "Bocardo Technologies India Pvt. Ltd.",
    alternateName: "Bocardo",
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/logo.png`,
      width: 244,
      height: 244,
      caption: "Bocardo Food Delivery Logo",
    },
    image: `${baseUrl}/og-image.png`,
    description:
      "Bocardo delivers fresh food from top kitchens at restaurant menu prices with zero surge charges and zero processing fees, currently delivering in Haldwani.",
    foundingLocation: {
      "@type": "Place",
      name: "Haldwani, Uttarakhand, India",
    },
    areaServed: [{ "@type": "City", name: "Haldwani" }],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-800-BOCARDO",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
        hoursAvailable: "Mo-Su 00:00-24:00",
      },
    ],
    sameAs: [
      "https://twitter.com/bocardo_in",
      "https://instagram.com/bocardo.in",
      "https://linkedin.com/company/bocardo",
    ],
  };

  const deliveryServiceSchema = {
    "@context": "https://schema.org",
    "@type": "DeliveryService",
    "@id": `${baseUrl}/#service`,
    name: "Bocardo Food Delivery Haldwani",
    serviceType: "On-demand Food Delivery",
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: "Haldwani, Uttarakhand, India",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "23:59",
    },
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bocardo: Food Delivery & Restaurants",
    operatingSystem: "iOS, Android",
    applicationCategory: "FoodAndDrinkApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(deliveryServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
    </>
  );
}
