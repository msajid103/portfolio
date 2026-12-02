import { site } from "@/data/site";

export default function JsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: site.shortName,
        url: site.url,
        jobTitle: "Freelance full-stack developer",
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "FAST Islamabad" },
        knowsAbout: ["Stripe", "SaaS billing", "React", "Node.js", "MongoDB", "Python", "LLM tool calling", "Gemini API"],
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: `${site.name}, freelance full-stack development`,
        url: site.url,
        description: site.description,
        founder: { "@id": `${site.url}/#person` },
        areaServed: "Worldwide",
        address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
        serviceType: ["Stripe billing integration", "Admin panel development", "AI chatbot development", "Full-stack web development"],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
