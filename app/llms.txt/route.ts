import { email, faqs, projects, services, socialMedia } from "@/data";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${siteName}`,
    "",
    `> ${siteDescription}`,
    "",
    "## About",
    "",
    "Harshivkrishna is a freelance web developer based in Chennai, India, working with clients worldwide. He designs and builds business websites, e-commerce stores, web apps and dashboards using Next.js, React, TypeScript, Node.js, MongoDB and modern hosting platforms.",
    "",
    "## Services",
    "",
    ...services.map(
      (service) => `- **${service.title}**: ${service.description}`
    ),
    "",
    "## Selected Client Projects",
    "",
    ...projects.map((project) => {
      const tech = project.tech.join(", ");
      return project.link
        ? `- [${project.title}](${project.link}) — ${project.des} Tech: ${tech}.`
        : `- **${project.title}** (live demo available on request) — ${project.des} Tech: ${tech}.`;
    }),
    "",
    "## Frequently Asked Questions",
    "",
    ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
    "## Contact",
    "",
    `- Email: ${email}`,
    ...socialMedia.map((social) => `- ${social.label}: ${social.link}`),
    "",
    "## Links",
    "",
    `- Website: ${siteUrl}/`,
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    `- Robots: ${siteUrl}/robots.txt`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
