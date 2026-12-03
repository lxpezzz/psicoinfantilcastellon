import { location } from "./location";
import { professionalProfile } from "./professional";
import { services } from "./services";
import { siteUrl } from "./site.mjs";

export const homeUrl = new URL("/", siteUrl).href;
export const websiteId = `${homeUrl}#website`;
export const businessId = `${homeUrl}#business`;
// Nombre comercial de la ficha de Google Business Profile y denominación visual de la web.
export const businessName = "Psico Infantil Castellón";
export const brandName = "PsicoInfantil Castellón";

// Nombre, colegiación, formación y puesto publicados en Sobre mí; áreas respaldadas por sus páginas de contenido.
export const professional = {
    "@type": "Person",
    "@id": `${homeUrl}#professional`,
    name: professionalProfile.name,
    url: new URL(professionalProfile.aboutHref, siteUrl).href,
    image: new URL("/og/sobre-mi.jpg", siteUrl).href,
    jobTitle: professionalProfile.jobTitle,
    worksFor: { "@id": businessId },
    identifier: {
        "@type": "PropertyValue",
        name: professionalProfile.collegeIdentifierName,
        value: professionalProfile.collegeNumber,
    },
    memberOf: {
        "@type": "Organization",
        name: professionalProfile.collegeName,
    },
    alumniOf: [
        {
            "@type": "CollegeOrUniversity",
            name: "Universitat de València",
        },
        {
            "@type": "CollegeOrUniversity",
            name: "Universidad Internacional de La Rioja (UNIR)",
        },
    ],
    knowsAbout: [
        "Psicología infantil",
        "Psicología juvenil",
        "TDAH",
        "Dislexia",
        "Altas capacidades",
        "Evaluación psicopedagógica",
        "Dificultades de aprendizaje",
        "Asesoramiento a familias",
    ],
};

export const businessEntity = {
    "@type": "MedicalBusiness",
    "@id": businessId,
    name: businessName,
    alternateName: brandName,
    url: homeUrl,
    logo: new URL("/logo_psicoinfantil.svg", siteUrl).href,
    image: new URL("/og/home.jpg", siteUrl).href,
    hasMap: location.googleMapsUrl,
    areaServed: {
        "@type": "City",
        name: "Castelló de la Plana",
    },
    address: {
        "@type": "PostalAddress",
        streetAddress: location.streetAddress,
        addressLocality: "Castelló de la Plana",
        postalCode: "12005",
        addressRegion: "Castelló",
        addressCountry: "ES",
    },
    geo: {
        "@type": "GeoCoordinates",
        latitude: 39.973579044715656,
        longitude: -0.03444007395846043,
    },
    openingHoursSpecification: [
        {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
            ],
            opens: "08:00",
            closes: "20:00",
        },
    ],
    // Teléfono publicado en Header.astro y Footer.astro.
    telephone: "+34614992148",
    sameAs: [
        "https://maps.google.com/?cid=4225123225601099366",
        "https://www.cop-cv.org/servicios/webs-de-colegiados/",
        "https://www.doctoralia.es/perfil/ana-diaz-berbel",
    ],
};

// Localidades publicadas en la web (ContactMap.astro).
const serviceAreaServed = [
    "Castelló de la Plana",
    "Almassora",
    "Burriana",
    "Vila-real",
].map((name) => ({
    "@type": "City",
    name,
}));

export const serviceEntities = services.map((service) => {
    const url = new URL(service.href, siteUrl).href;

    return {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.description.trim(),
        url,
        areaServed: serviceAreaServed,
        provider: [{ "@id": businessId }, { "@id": professional["@id"] }],
    };
});

export const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": websiteId,
            url: homeUrl,
            name: brandName,
            alternateName: businessName,
            publisher: { "@id": businessId },
        },
        {
            ...businessEntity,
            founder: { "@id": professional["@id"] },
            subjectOf: { "@id": websiteId },
            makesOffer: serviceEntities.map((service) => ({
                "@type": "Offer",
                itemOffered: { "@id": service["@id"] },
            })),
        },
        {
            ...professional,
            subjectOf: { "@id": websiteId },
        },
        ...serviceEntities,
    ],
};
