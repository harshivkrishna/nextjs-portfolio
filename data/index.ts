export const email = "harshivkrishnam@gmail.com";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Services", link: "#services" },
  { name: "Projects", link: "#projects" },
  { name: "Process", link: "#process" },
  { name: "Hire Me", link: "#contact", cta: true },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I partner with businesses to turn ideas into fast, polished websites people love to use.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Based in Chennai, collaborating with clients across time zones",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Always learning and shipping with modern tools",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title:
      "Freelance web developer focused on clean design, performance and measurable results.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title:
      "Currently building an AI-powered IPC classification platform with OCR and machine learning.",
    description: "",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Have a project in mind? Let's build something great together.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export type Project = {
  id: number;
  title: string;
  category: string;
  des: string;
  img: string;
  link?: string;
  tech: string[];
  github?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "IRA Hospitality",
    category: "Hospitality · Brand Website",
    des: "Brand website and admin CMS for a Hyderabad hospitality consultancy — immersive 3D hero, service showcase, blog and enquiry management.",
    img: "/projects/ira-hospitality.png",
    link: "https://www.irahospitality.co.in/",
    tech: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Node.js", "MongoDB"],
    featured: true,
  },
  {
    id: 2,
    title: "Irya Vineyards",
    category: "Hospitality · Booking Platform",
    des: "Luxury wine resort platform with age-gated entry, room and experience reservations, Razorpay payments, PDF confirmations and an admin dashboard.",
    img: "/projects/irya-vineyards.png",
    link: "https://iryavineyards.com/",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Razorpay"],
    featured: true,
  },
  {
    id: 3,
    title: "IRA Hospitality HRMS",
    category: "Hospitality · HR & Payroll Platform",
    des: "Enterprise workforce platform for IRA Hospitality — unified auth with 2FA, employee lifecycle, attendance and shifts, payroll with statutory compliance, tasks, KYC and real-time notifications.",
    img: "/projects/ira-hrms.png",
    tech: ["React", "TypeScript", "Ant Design", "Node.js", "Express", "MongoDB", "Redis"],
    featured: true,
  },
  {
    id: 4,
    title: "Stories by Credible",
    category: "Wedding Photography · Studio Website",
    des: "Editorial wedding photography and film studio site — cinematic hero, portfolio gallery, booking journey, FAQs and an enquiry form for a Raipur-based studio.",
    img: "/projects/credible.png",
    link: "https://credible-rho.vercel.app/",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Swiper"],
    featured: true,
  },
  {
    id: 5,
    title: "Bakesnaya",
    category: "E-commerce · Bakery Storefront",
    des: "Full-stack storefront and admin workspace for a Chennai bakehouse — offers, Razorpay and cash-on-delivery checkout, transactional inventory and retry-safe orders.",
    img: "/projects/bakesnaya.png",
    link: "https://bakesnaya.vercel.app/",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Razorpay"],
    featured: true,
  },
  {
    id: 6,
    title: "ZIVRA",
    category: "E-commerce · Fashion Storefront",
    des: "Streetwear commerce platform with product variants, persistent bag, offer validation, secure accounts, COD checkout and an operations panel.",
    img: "/projects/zivra.png",
    link: "https://zivra-tau.vercel.app/",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    featured: true,
  },
  {
    id: 7,
    title: "Mighty Plethora Events",
    category: "Creative Studio · Portfolio",
    des: "Editorial portfolio for a beauty and photography studio with an animated Swiper hero carousel, services, gallery, blog and enquiry pages.",
    img: "/projects/mighty-plethora.png",
    link: "https://mighty-plethora-web.vercel.app/",
    tech: ["React", "Tailwind CSS", "Swiper", "Vite"],
    featured: true,
  },
  {
    id: 8,
    title: "HomeSphere",
    category: "Interior Design · Lead Generation",
    des: "Luxury interior design studio website with a 3-step instant quote calculator, services, project gallery and EmailJS lead capture.",
    img: "/projects/homesphere.png",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "EmailJS"],
    featured: true,
  },
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I design and build business websites, e-commerce stores, custom web apps and dashboards — handling everything from UI development and API integration to deployment and ongoing support.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most marketing websites take 2–4 weeks, while e-commerce stores and custom web apps typically take 4–8 weeks depending on scope. You'll get a clear timeline and milestones before we start.",
  },
  {
    question: "Do you work with clients outside Chennai or India?",
    answer:
      "Yes. I'm based in Chennai and collaborate with clients across time zones over email, WhatsApp and video calls, with regular preview links so you can follow progress.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "I build with Next.js, React, TypeScript, Tailwind CSS and Node.js, and work with MongoDB, Redis, Razorpay, AWS S3 and modern hosting platforms like Vercel.",
  },
  {
    question: "How do we get started?",
    answer:
      "Email harshivkrishnam@gmail.com or use the contact section below with a short brief. We'll schedule a quick discovery call, align on scope and timeline, and I'll share a fixed quote.",
  },
];

export const services = [
  {
    title: "Business Websites",
    description:
      "Conversion-focused websites that tell your story, build trust and turn visitors into enquiries.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    title: "E-commerce Stores",
    description:
      "Full-stack online stores with product catalogues, secure checkout, payments, inventory and an admin dashboard.",
    tags: ["MERN Stack", "Razorpay", "MongoDB"],
  },
  {
    title: "Web Apps & Dashboards",
    description:
      "Custom booking systems, portals and internal tools designed around the way your business works.",
    tags: ["Next.js", "Node.js", "REST APIs"],
  },
  {
    title: "UI Development",
    description:
      "Pixel-perfect, accessible interfaces built from Figma designs with smooth motion and responsive layouts.",
    tags: ["React", "TypeScript", "Framer Motion"],
  },
  {
    title: "Performance & SEO",
    description:
      "Core Web Vitals, technical SEO and clean metadata so your website loads fast and ranks well.",
    tags: ["Lighthouse", "SEO", "Analytics"],
  },
  {
    title: "Care & Maintenance",
    description:
      "Ongoing updates, bug fixes, hosting support and continuous improvements after launch.",
    tags: ["Support", "Monitoring", "Updates"],
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Freelance Web Developer",
    desc: "Designed and delivered websites, e-commerce stores and web apps for hospitality, interior design, fashion and F&B brands — from first concept to deployment.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 2,
    title: "Full Stack Web Developer Intern — Znyck Technologies",
    desc: "Built responsive web applications with React.js and Next.js, collaborating on frontend features and API integrations.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Web Development Intern — GAO Tek Inc.",
    desc: "Built and maintained WordPress websites with Elementor, improving page layouts and on-page optimisation.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/harshivkrishna",
    label: "GitHub",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/harshivkrishnam",
    label: "LinkedIn",
  },
  {
    id: 3,
    img: "/insta.svg",
    link: "https://www.instagram.com/harshivkrishna/",
    label: "Instagram",
  },
];
