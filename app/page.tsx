import { email, faqs, navItems, projects, services, socialMedia } from "@/data";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import Footer from "@/components/Footer";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import RecentProjects from "@/components/RecentProjects";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";
import { FloatingNav } from "@/components/ui/FloatingNavbar";

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: "Chennai",
  addressRegion: "Tamil Nadu",
  addressCountry: "IN",
};

const knowsAbout = [
  "Web Development",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "E-commerce Development",
  "Web Application Development",
  "Search Engine Optimization",
  "UI Development",
];

const Home = () => {
  const personId = `${siteUrl}/#person`;
  const businessId = `${siteUrl}/#business`;
  const websiteId = `${siteUrl}/#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: siteName,
        description: siteDescription,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Harshivkrishna",
        url: `${siteUrl}/`,
        image: `${siteUrl}/og-image.png`,
        jobTitle: "Freelance Web Developer",
        email: `mailto:${email}`,
        address: postalAddress,
        sameAs: socialMedia.map((social) => social.link),
        knowsAbout,
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: siteName,
        url: `${siteUrl}/`,
        image: `${siteUrl}/og-image.png`,
        logo: `${siteUrl}/icon-512.png`,
        description: siteDescription,
        email: `mailto:${email}`,
        priceRange: "$$",
        address: postalAddress,
        areaServed: "Worldwide",
        founder: { "@id": personId },
        sameAs: socialMedia.map((social) => social.link),
        knowsAbout,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Freelance web development services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              serviceType: service.title,
              provider: { "@id": businessId },
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Selected client projects",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.des,
            image: `${siteUrl}${project.img}`,
            ...(project.link ? { url: project.link } : {}),
            keywords: project.tech.join(", "),
            creator: { "@id": personId },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <Services />
        <RecentProjects />
        <Experience />
        <Approach />
        <FAQ />
        <Footer />
      </div>
    </main>
  );
};

export default Home;
