import { EMAIL, GITHUB, LINKEDIN, SITE_URL, WORKS } from "./site";

// Structured data: tells Google who the site is about and what each project page describes.
// Test changes at https://search.google.com/test/rich-results

const PERSON = `${SITE_URL}/#person`;

export const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Sonal Sai",
      alternateName: ["sonalsai", "Sonal Sai Portfolio"],
      url: `${SITE_URL}/`,
      inLanguage: "en-IN",
      author: { "@id": PERSON },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": PERSON,
        name: "Sonal Sai",
        givenName: "Sonal",
        familyName: "Sai",
        alternateName: "sonalsai",
        jobTitle: "Full Stack Software Engineer",
        description:
          "Full-stack software engineer building React, TypeScript, Python and real-time web applications, with multi-tenant security and DevSecOps.",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/sonal-sai.webp`,
        email: `mailto:${EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thrissur",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: "AOT Technologies" },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Maharaja's Technological Institute (MTI), Thrissur",
        },
        knowsAbout: [
          "Full Stack Development",
          "React and TypeScript",
          "Python and Flask",
          "BPMN 2.0 and DMN Workflow Automation",
          "PostgreSQL Row-Level Security",
          "NATS and Celery",
          "DevSecOps and Container Security",
          "Keycloak, OpenID Connect and Role-Based Access",
          "WebRTC and WebSockets",
        ],
        sameAs: [GITHUB, LINKEDIN, WORKS],
      },
    },
  ],
};

export const projectSchema = (app, project) => {
  const url = `${SITE_URL}/projects/${app.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: app.name,
        alternateName: app.alternateName,
        description: project.description,
        url: app.liveUrl,
        mainEntityOfPage: url,
        image: SITE_URL + project.visuals[0].src,
        applicationCategory: app.category,
        operatingSystem: "Any",
        author: { "@type": "Person", "@id": PERSON, name: "Sonal Sai", url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Sonal Sai", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: app.name, item: url },
        ],
      },
    ],
  };
};
