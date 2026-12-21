import heroLiving from "@/assets/hero-living.jpg";
import aboutHero from "@/assets/about-hero.jpg";
import moodboard from "@/assets/moodboard.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

export const images = {
  heroLiving,
  aboutHero,
  moodboard,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  blog1,
  blog2,
  blog3,
};

export const studio = {
  name: "Studio Aurea",
  tagline: "Interior Design Studio",
  address: ["123, Design Street,", "Indiranagar, Bangalore 560038"],
  phone: "+91 98765 43210",
  email: "hello@studioaurea.in",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  blurb:
    "We design thoughtful, functional and timeless spaces that elevate the way you live and work.",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Our Process", to: "/process" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const highlights = [
  {
    icon: "sofa",
    title: "Bespoke Designs",
    text: "Tailored to your lifestyle and preferences.",
  },
  {
    icon: "gem",
    title: "Quality & Craftsmanship",
    text: "Premium materials and meticulous attention.",
  },
  {
    icon: "leaf",
    title: "End-to-End Solutions",
    text: "From concept to completion seamlessly.",
  },
  {
    icon: "clock",
    title: "Timeless & Elegant",
    text: "Designs that stand the test of time.",
  },
] as const;

export type Service = {
  slug: string;
  icon: string;
  title: string;
  short: string;
  text: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "residential-design",
    icon: "lamp",
    title: "Residential Design",
    short: "Beautiful interiors for your home.",
    text: "Beautiful homes that reflect your lifestyle and personality.",
    image: project1,
  },
  {
    slug: "commercial-design",
    icon: "building",
    title: "Commercial Design",
    short: "Functional and inspiring workspaces.",
    text: "Functional and inspiring workspaces that enhance productivity and brand identity.",
    image: project4,
  },
  {
    slug: "space-planning",
    icon: "ruler",
    title: "Space Planning",
    short: "Smart layouts that maximise space.",
    text: "Smart layouts that maximise space and improve functionality.",
    image: moodboard,
  },
  {
    slug: "turnkey-solutions",
    icon: "key",
    title: "Turnkey Solutions",
    short: "End-to-end execution made effortless.",
    text: "End-to-end execution with complete project management.",
    image: project3,
  },
  {
    slug: "renovation",
    icon: "home",
    title: "Renovation",
    short: "Transforming spaces with a fresh perspective.",
    text: "Transforming existing spaces into modern, beautiful environments.",
    image: blog2,
  },
  {
    slug: "custom-furniture",
    icon: "armchair",
    title: "Custom Furniture",
    short: "Bespoke pieces crafted just for you.",
    text: "Bespoke furniture designed to perfectly fit your space and taste.",
    image: blog3,
  },
  {
    slug: "lighting-design",
    icon: "lightbulb",
    title: "Lighting Design",
    short: "Layered light that sets the mood.",
    text: "Thoughtful lighting solutions that set the perfect mood and ambience.",
    image: project5,
  },
  {
    slug: "styling-decor",
    icon: "flower",
    title: "Styling & Décor",
    short: "Curating the perfect finishing touches.",
    text: "Curating the perfect finishes and décor for a polished look.",
    image: blog1,
  },
];

export type Project = {
  slug: string;
  title: string;
  category: "Residential" | "Commercial" | "Hospitality" | "Renovation";
  location: string;
  image: string;
  area: string;
  year: string;
  duration: string;
  style: string;
  photographer: string;
  summary: string;
  brief: string;
  challenge: string;
  solution: string;
  concept: string;
  gallery: string[];
  materials: { name: string; tone: string }[];
};

export const projects: Project[] = [
  {
    slug: "modern-minimal-home",
    title: "Modern Minimal Home",
    category: "Residential",
    location: "Bangalore",
    image: project1,
    area: "2600 sq.ft.",
    year: "2024",
    duration: "14 Weeks",
    style: "Modern Minimal",
    photographer: "Ishita Verma",
    summary:
      "A calm, clutter-free home designed for a young family. We combined warm neutrals, natural materials and clean lines to create a timeless space that feels cosy, functional and elegant.",
    brief:
      "The client wanted a modern, minimal home that feels warm and inviting for their family. The key requirements were ample storage, a neutral palette, and a seamless flow between spaces.",
    challenge:
      "The existing layout had dark, closed-off spaces and poor natural light. The challenge was to open up the space, improve functionality and create a timeless design within budget.",
    solution:
      "We reimagined the layout to enhance flow and natural light, used a warm neutral palette with natural textures, and designed custom storage solutions to keep the space clutter-free.",
    concept:
      "The concept was to create a serene, minimal home that embraces natural light, earthy tones and simplicity. Inspired by Japandi and modern minimal aesthetics.",
    gallery: [project1, heroLiving, moodboard, blog1],
    materials: [
      { name: "Warm White", tone: "oklch(0.96 0.01 85)" },
      { name: "Beige", tone: "oklch(0.9 0.02 80)" },
      { name: "Light Oak", tone: "oklch(0.78 0.05 70)" },
      { name: "Walnut", tone: "oklch(0.45 0.05 55)" },
      { name: "Limestone", tone: "oklch(0.92 0.012 85)" },
      { name: "Travertine", tone: "oklch(0.87 0.02 78)" },
      { name: "Linen", tone: "oklch(0.93 0.015 88)" },
      { name: "Brass", tone: "oklch(0.72 0.08 78)" },
    ],
  },
  {
    slug: "serene-apartment",
    title: "Serene Apartment",
    category: "Residential",
    location: "Bangalore",
    image: project2,
    area: "1450 sq.ft.",
    year: "2024",
    duration: "10 Weeks",
    style: "Warm Minimal",
    photographer: "Ishita Verma",
    summary:
      "A restful two-bedroom apartment layered in soft linens, pale oak and warm lighting for a couple who wanted calm at the end of every day.",
    brief:
      "A restful home for a working couple, with a quiet bedroom suite and a flexible living area for guests.",
    challenge:
      "A narrow floor plate with limited daylight in the core of the apartment.",
    solution:
      "Reflective finishes, sheer drapery and a layered lighting scheme carry daylight deeper into the plan.",
    concept:
      "Soft, tactile and tonal — a palette of oat, linen and pale oak with a single walnut accent.",
    gallery: [project2, blog3, moodboard],
    materials: [
      { name: "Oat", tone: "oklch(0.93 0.02 85)" },
      { name: "Pale Oak", tone: "oklch(0.8 0.045 72)" },
      { name: "Linen", tone: "oklch(0.94 0.012 88)" },
      { name: "Brass", tone: "oklch(0.72 0.08 78)" },
    ],
  },
  {
    slug: "luxury-villa",
    title: "Luxury Villa",
    category: "Residential",
    location: "Goa",
    image: project3,
    area: "5200 sq.ft.",
    year: "2023",
    duration: "26 Weeks",
    style: "Contemporary Luxury",
    photographer: "Rohan Kapoor",
    summary:
      "A double-height villa living room where fluted oak, travertine and layered lighting frame the garden beyond.",
    brief: "A holiday villa that feels generous, warm and effortless to host in.",
    challenge: "Balancing the scale of double-height volumes with genuine intimacy.",
    solution:
      "Grounded seating islands, warm fluted joinery and a cove-lit ceiling bring the volume down to human scale.",
    concept: "Quiet luxury: honest materials, restrained detail, generous proportion.",
    gallery: [project3, heroLiving, blog1],
    materials: [
      { name: "Travertine", tone: "oklch(0.87 0.02 78)" },
      { name: "Fluted Oak", tone: "oklch(0.72 0.06 68)" },
      { name: "Bronze", tone: "oklch(0.55 0.06 60)" },
      { name: "Ivory", tone: "oklch(0.95 0.01 88)" },
    ],
  },
  {
    slug: "contemporary-office",
    title: "Contemporary Office",
    category: "Commercial",
    location: "Bangalore",
    image: project4,
    area: "3800 sq.ft.",
    year: "2024",
    duration: "12 Weeks",
    style: "Warm Contemporary",
    photographer: "Arjun Nair",
    summary:
      "A boutique studio office where warm oak workstations, brass pendants and greenery replace corporate grey.",
    brief: "A workspace that reads like a home and still performs for 40 people.",
    challenge: "Acoustics and density without losing warmth.",
    solution: "Upholstered pods, timber baffles and a soft, layered lighting scheme.",
    concept: "Residential warmth, commercial discipline.",
    gallery: [project4, moodboard],
    materials: [
      { name: "Oak", tone: "oklch(0.78 0.05 70)" },
      { name: "Wool Felt", tone: "oklch(0.7 0.02 80)" },
      { name: "Brass", tone: "oklch(0.72 0.08 78)" },
      { name: "Charcoal", tone: "oklch(0.35 0.01 60)" },
    ],
  },
  {
    slug: "boutique-restaurant",
    title: "Boutique Restaurant",
    category: "Hospitality",
    location: "Mumbai",
    image: project5,
    area: "2200 sq.ft.",
    year: "2023",
    duration: "16 Weeks",
    style: "Warm Rustic",
    photographer: "Ishita Verma",
    summary:
      "Rattan pendants, banquette seating and candle-warm light create an intimate 60-cover dining room.",
    brief: "An intimate neighbourhood restaurant with a strong photographic identity.",
    challenge: "Delivering intimacy in a wide, open shell.",
    solution: "Zoned banquettes, low pendants and a plaster-and-timber material story.",
    concept: "Candlelight, clay and cane.",
    gallery: [project5, project6],
    materials: [
      { name: "Clay Plaster", tone: "oklch(0.82 0.03 70)" },
      { name: "Cane", tone: "oklch(0.8 0.06 78)" },
      { name: "Teak", tone: "oklch(0.52 0.06 55)" },
      { name: "Amber Glass", tone: "oklch(0.68 0.09 70)" },
    ],
  },
  {
    slug: "cozy-cafe",
    title: "Cozy Cafe",
    category: "Hospitality",
    location: "Pune",
    image: project6,
    area: "950 sq.ft.",
    year: "2024",
    duration: "8 Weeks",
    style: "Minimal Warm",
    photographer: "Rohan Kapoor",
    summary:
      "A compact speciality coffee bar in oak and lime plaster, built around a single sculptural counter.",
    brief: "A small-footprint cafe with a memorable counter moment.",
    challenge: "Fitting service, seating and storage into 950 sq.ft.",
    solution: "A single joinery gesture holds the bar, storage and display.",
    concept: "One counter, one material, one gesture.",
    gallery: [project6, blog3],
    materials: [
      { name: "Lime Plaster", tone: "oklch(0.88 0.02 82)" },
      { name: "Oak", tone: "oklch(0.78 0.05 70)" },
      { name: "Brass", tone: "oklch(0.72 0.08 78)" },
      { name: "Concrete", tone: "oklch(0.72 0.008 80)" },
    ],
  },
  {
    slug: "creative-workspace",
    title: "Creative Workspace",
    category: "Commercial",
    location: "Hyderabad",
    image: project4,
    area: "4100 sq.ft.",
    year: "2023",
    duration: "14 Weeks",
    style: "Modern Craft",
    photographer: "Arjun Nair",
    summary:
      "A studio for a design agency: flexible benches, a library wall and a lounge that doubles as a gallery.",
    brief: "A workspace that can host clients, talks and exhibitions.",
    challenge: "Multiple uses in one continuous room.",
    solution: "Mobile furniture, a fixed library spine and track lighting throughout.",
    concept: "A workshop, not an office.",
    gallery: [project4, project1],
    materials: [
      { name: "Birch Ply", tone: "oklch(0.85 0.04 78)" },
      { name: "Steel", tone: "oklch(0.6 0.008 70)" },
      { name: "Linen", tone: "oklch(0.93 0.015 88)" },
      { name: "Olive", tone: "oklch(0.55 0.04 120)" },
    ],
  },
  {
    slug: "earthy-tones-home",
    title: "Earthy Tones Home",
    category: "Residential",
    location: "Chennai",
    image: project2,
    area: "1900 sq.ft.",
    year: "2023",
    duration: "12 Weeks",
    style: "Earthy Modern",
    photographer: "Ishita Verma",
    summary:
      "Terracotta, raw silk and reclaimed teak give this family apartment a grounded, handmade warmth.",
    brief: "A home that celebrates local craft and family life.",
    challenge: "Blending heirloom furniture with a contemporary shell.",
    solution: "A tonal earthy palette lets the heirlooms read as sculpture.",
    concept: "Handmade, grounded, generous.",
    gallery: [project2, blog1],
    materials: [
      { name: "Terracotta", tone: "oklch(0.63 0.09 45)" },
      { name: "Raw Silk", tone: "oklch(0.9 0.02 84)" },
      { name: "Teak", tone: "oklch(0.52 0.06 55)" },
      { name: "Kota Stone", tone: "oklch(0.55 0.02 140)" },
    ],
  },
  {
    slug: "heritage-home-renovation",
    title: "Heritage Home Renovation",
    category: "Renovation",
    location: "Delhi",
    image: blog1,
    area: "3200 sq.ft.",
    year: "2024",
    duration: "22 Weeks",
    style: "Heritage Contemporary",
    photographer: "Rohan Kapoor",
    summary:
      "A careful renovation that restores original arches and terrazzo while quietly modernising every service.",
    brief: "Restore the character, modernise everything behind the walls.",
    challenge: "Original structure with failing services and dark rooms.",
    solution: "Restored arches, re-poured terrazzo, new services and rebalanced daylight.",
    concept: "Old bones, new breath.",
    gallery: [blog1, blog3, project2],
    materials: [
      { name: "Terrazzo", tone: "oklch(0.86 0.014 82)" },
      { name: "Lime Wash", tone: "oklch(0.92 0.012 86)" },
      { name: "Rosewood", tone: "oklch(0.42 0.05 45)" },
      { name: "Antique Brass", tone: "oklch(0.66 0.07 72)" },
    ],
  },
];

export const projectCategories = [
  "All Projects",
  "Residential",
  "Commercial",
  "Hospitality",
  "Renovation",
] as const;

export const processSteps = [
  {
    no: "01",
    icon: "phone",
    title: "Connect & Understand",
    short: "We understand your needs and vision.",
    text: "We start with a conversation to understand your lifestyle, needs, preferences and budget.",
    image: project1,
  },
  {
    no: "02",
    icon: "clipboard",
    title: "Research & Concept",
    short: "Concept, layout and design development.",
    text: "Our team researches, brainstorms and creates a design concept, mood board and layout that aligns with your vision.",
    image: moodboard,
  },
  {
    no: "03",
    icon: "pencil",
    title: "Design Development",
    short: "3D visualisations and material selection.",
    text: "We develop detailed 2D/3D designs, material palettes and selections to bring the concept to life.",
    image: project3,
  },
  {
    no: "04",
    icon: "file",
    title: "Proposal & Estimate",
    short: "Transparent costing and timeline.",
    text: "You receive a detailed proposal with a transparent cost estimate and project timeline.",
    image: blog3,
  },
  {
    no: "05",
    icon: "hardhat",
    title: "Execution & Implementation",
    short: "Precise execution with quality craftsmanship.",
    text: "We manage the execution, coordinate with vendors and craftsmen, and ensure quality at every step.",
    image: project4,
  },
  {
    no: "06",
    icon: "check",
    title: "Final Styling & Handover",
    short: "Delivering a space ready to live in.",
    text: "We style your space with the finishing touches and hand it over — ready for you to live and love.",
    image: heroLiving,
  },
] as const;

export const values = [
  {
    icon: "gem",
    title: "Quality",
    text: "We never compromise on quality. Every material, every finish and every detail is carefully chosen.",
  },
  {
    icon: "users",
    title: "Integrity",
    text: "Honest communication and transparent processes are the foundation of our client relationships.",
  },
  {
    icon: "lightbulb",
    title: "Creativity",
    text: "We bring fresh ideas and innovative design solutions that are both beautiful and functional.",
  },
  {
    icon: "leaf",
    title: "Sustainability",
    text: "We design responsibly, using sustainable materials and eco-friendly solutions wherever possible.",
  },
] as const;

export const stats = [
  { value: 10, suffix: "+", label: "Years of Experience", icon: "sofa" },
  { value: 250, suffix: "+", label: "Projects Completed", icon: "building" },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: "users" },
  { value: 15, suffix: "+", label: "Design Awards", icon: "trophy" },
] as const;

export const team = [
  {
    name: "Ananya Mehta",
    role: "Founder & Principal Designer",
    image: team1,
    bio: "Ananya is an interior designer with over 10 years of experience in creating beautiful, functional and timeless spaces.",
  },
  { name: "Rohan Kapoor", role: "Creative Director", image: team2 },
  { name: "Ishita Verma", role: "Senior Interior Designer", image: team3 },
  { name: "Arjun Nair", role: "Project Manager", image: team4 },
] as const;

export const awards = [
  { title: "India Interior Design Awards 2023", note: "Excellence in Residential Design" },
  { title: "Design Excellence Awards 2022", note: "Best Luxury Interior Design" },
  { title: "International Design Awards 2021", note: "Honorable Mention" },
  { title: "Asia Design Awards 2020", note: "Best Interior Concept" },
] as const;

export const testimonials = [
  {
    quote:
      "Studio Aurea transformed our house into a home. Their attention to detail and creativity is exceptional.",
    name: "Priya Sharma",
    location: "Bangalore",
    project: "Modern Minimal Home",
  },
  {
    quote:
      "A professional team that listens, understands and delivers beyond expectations.",
    name: "Rohan Mehta",
    location: "Bangalore",
    project: "Contemporary Office",
  },
  {
    quote:
      "From concept to completion, the experience was seamless and the results are stunning!",
    name: "Ananya Iyer",
    location: "Hyderabad",
    project: "Luxury Villa",
  },
  {
    quote:
      "They respected our budget and still delivered a home that feels far more expensive than it was.",
    name: "Karthik Rao",
    location: "Chennai",
    project: "Earthy Tones Home",
  },
  {
    quote:
      "Our cafe was fully designed and built in eight weeks. Guests comment on the interiors every single day.",
    name: "Meera Joshi",
    location: "Pune",
    project: "Cozy Cafe",
  },
  {
    quote:
      "The 3D visualisations were so accurate that the finished space felt familiar the moment we walked in.",
    name: "Devansh Gupta",
    location: "Delhi",
    project: "Heritage Home Renovation",
  },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  intro: string[];
  sections: { heading: string; body: string; image?: string }[];
  quote: string;
  conclusion: string;
};

export const posts: Post[] = [
  {
    slug: "interior-design-trends-2024",
    title: "Top 10 Interior Design Trends for 2024",
    category: "Design Trends",
    excerpt:
      "Discover the latest colour palettes, materials and styles shaping beautiful homes this year.",
    date: "May 2, 2024",
    readTime: "6 min read",
    image: blog1,
    author: "Ananya Mehta",
    intro: [
      "Interior design in 2024 is all about creating spaces that are not only beautiful but also functional, sustainable and deeply personal. From earthy colour palettes to multifunctional furniture, this year's trends focus on comfort, wellness and timeless aesthetics.",
      "Here are the top ten interior design trends that will define modern homes in 2024.",
    ],
    sections: [
      {
        heading: "1. Earthy Neutrals Are Here to Stay",
        body: "Warm beiges, soft browns, clay tones and muted greens continue to dominate interior palettes. These colours create a calm, grounding atmosphere and work beautifully in any space.",
        image: heroLiving,
      },
      {
        heading: "2. Sustainable & Natural Materials",
        body: "Sustainability is more than a trend — it's a lifestyle. Natural materials like wood, rattan, linen, stone and clay are being used to create elegant, eco-friendly spaces.",
        image: moodboard,
      },
      {
        heading: "3. Curved Furniture & Soft Edges",
        body: "Say goodbye to sharp lines. Curved sofas, rounded coffee tables and soft-edged décor bring a sense of flow and softness to interiors.",
        image: aboutHero,
      },
    ],
    quote:
      "A well-designed home is a reflection of the people who live in it. Make it beautiful, make it you.",
    conclusion:
      "These trends prove that 2024 is all about balance — between aesthetics and functionality, modern and natural, beauty and purpose. Choose what resonates with you and create a space that feels like home.",
  },
  {
    slug: "choosing-the-right-colour-palette",
    title: "How to Choose the Right Colour Palette for Your Home",
    category: "Tips & Guide",
    excerpt:
      "A complete guide to understanding colours, moods and combinations that work for every space.",
    date: "Apr 18, 2024",
    readTime: "5 min read",
    image: blog3,
    author: "Rohan Kapoor",
    intro: [
      "Colour sets the emotional temperature of a room long before furniture does. The right palette makes a small room feel generous and a large room feel intimate.",
    ],
    sections: [
      {
        heading: "Start With Light",
        body: "Observe how daylight moves through the room across the day. North-facing rooms need warmer tones; south-facing rooms can carry cooler, deeper shades.",
        image: blog3,
      },
      {
        heading: "Build a 60-30-10 Palette",
        body: "Sixty per cent base tone, thirty per cent secondary, ten per cent accent. This simple ratio keeps a scheme cohesive without feeling flat.",
      },
    ],
    quote: "Colour is the quietest, most powerful material in a designer's toolkit.",
    conclusion:
      "Test large samples on your own walls, live with them for a week, and only then commit. A palette that works in your light will always beat a palette that works in a photograph.",
  },
  {
    slug: "styling-with-textures-and-layers",
    title: "Styling Your Home With Textures and Layers",
    category: "Styling",
    excerpt: "Learn how layering textures adds depth, warmth and personality to your interiors.",
    date: "Apr 5, 2024",
    readTime: "4 min read",
    image: blog3,
    author: "Ishita Verma",
    intro: [
      "A neutral room only feels rich when texture does the work that colour usually would.",
    ],
    sections: [
      {
        heading: "Mix Three Weights",
        body: "Pair something coarse (jute, boucle), something smooth (plaster, glass) and something reflective (brass, glazed ceramic) in every room.",
        image: moodboard,
      },
    ],
    quote: "Texture is what makes a neutral room feel expensive.",
    conclusion: "Layer slowly, and let each piece earn its place.",
  },
  {
    slug: "small-space-big-impact",
    title: "Small Space, Big Impact: Smart Decor Ideas",
    category: "Space Planning",
    excerpt: "Clever design and space-saving ideas to make the most of small apartments.",
    date: "Mar 25, 2024",
    readTime: "6 min read",
    image: blog2,
    author: "Ananya Mehta",
    intro: ["Small homes don't need less design — they need more precise design."],
    sections: [
      {
        heading: "Buy Fewer, Better Pieces",
        body: "One generous sofa reads calmer than three small ones. Scale up, reduce the count.",
        image: blog2,
      },
    ],
    quote: "In a small home, every centimetre should be doing two jobs.",
    conclusion: "Plan storage first, style second, and the space will feel twice its size.",
  },
  {
    slug: "guide-to-sustainable-materials",
    title: "A Guide to Sustainable Interior Materials",
    category: "Materials",
    excerpt:
      "Explore eco-friendly materials that are beautiful, durable and better for the planet.",
    date: "Mar 10, 2024",
    readTime: "5 min read",
    image: moodboard,
    author: "Rohan Kapoor",
    intro: ["Sustainability in interiors is mostly a question of longevity."],
    sections: [
      {
        heading: "Choose Materials That Age Well",
        body: "Solid timber, lime plaster, natural stone and wool all improve with time instead of degrading.",
        image: moodboard,
      },
    ],
    quote: "The most sustainable interior is the one you never need to redo.",
    conclusion: "Specify for repairability, and beauty will follow.",
  },
  {
    slug: "modern-minimalism",
    title: "Modern Minimalism: Less is Beautiful",
    category: "Inspiration",
    excerpt: "Why minimal design continues to be a timeless choice for modern living spaces.",
    date: "Feb 28, 2024",
    readTime: "4 min read",
    image: project1,
    author: "Ishita Verma",
    intro: ["Minimalism isn't emptiness — it's editing."],
    sections: [
      {
        heading: "Edit, Then Warm",
        body: "Reduce the object count, then reintroduce warmth through material and light.",
        image: project1,
      },
    ],
    quote: "Minimalism is the discipline of keeping only what earns its place.",
    conclusion: "A minimal home should feel generous, never austere.",
  },
  {
    slug: "renovation-checklist",
    title: "7 Things to Consider Before Renovating Your Home",
    category: "Renovation",
    excerpt: "Key points to plan, budget and execute a successful home renovation.",
    date: "Feb 15, 2024",
    readTime: "6 min read",
    image: blog2,
    author: "Arjun Nair",
    intro: ["Renovation is ninety per cent sequencing and ten per cent styling."],
    sections: [
      {
        heading: "Survey Before You Dream",
        body: "Services, structure and moisture come before mood boards. Always.",
        image: blog2,
      },
    ],
    quote: "Every rupee spent on surveying saves five during execution.",
    conclusion: "Plan the boring parts properly and the beautiful parts get easy.",
  },
  {
    slug: "bathroom-design-ideas",
    title: "Bathroom Design Ideas You'll Love",
    category: "Room Ideas",
    excerpt: "From luxurious to minimal, explore stunning bathroom ideas for every style.",
    date: "Jan 30, 2024",
    readTime: "5 min read",
    image: blog2,
    author: "Ishita Verma",
    intro: ["The bathroom is the smallest room and the easiest to over-design."],
    sections: [
      {
        heading: "One Hero Material",
        body: "Choose a single stone or tile to carry the room and keep everything else quiet.",
        image: blog2,
      },
    ],
    quote: "Restraint is the fastest route to a calm bathroom.",
    conclusion: "Warm light, one hero material, and honest brass.",
  },
  {
    slug: "designing-productive-workspaces",
    title: "Designing Productive Workspaces",
    category: "Commercial",
    excerpt: "How thoughtful interiors can improve focus, creativity and well-being at work.",
    date: "Jan 12, 2024",
    readTime: "5 min read",
    image: project4,
    author: "Arjun Nair",
    intro: ["Productivity is an environmental outcome, not a personality trait."],
    sections: [
      {
        heading: "Acoustics First",
        body: "Sound, not layout, is the most common reason offices feel exhausting.",
        image: project4,
      },
    ],
    quote: "Design the sound of a workplace and the rest becomes easier.",
    conclusion: "Warm materials, layered light and quiet zones outperform any open-plan trend.",
  },
];

export const blogCategories = [
  { name: "Design Trends", count: 12 },
  { name: "Tips & Guide", count: 18 },
  { name: "Space Planning", count: 10 },
  { name: "Styling", count: 9 },
  { name: "Materials", count: 8 },
  { name: "Renovation", count: 7 },
  { name: "Room Ideas", count: 11 },
  { name: "Commercial", count: 6 },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A residential project usually takes 10 to 16 weeks from concept to handover, depending on scope, size and material lead times. We share a detailed timeline with your proposal.",
  },
  {
    q: "Is there a fee for the first consultation?",
    a: "The first consultation is complimentary. It is a 45-minute conversation about your space, requirements, timeline and budget, after which we share an approach note.",
  },
  {
    q: "What should I prepare for the consultation?",
    a: "Floor plans if you have them, a few reference images you like, and a rough budget range. Nothing needs to be final — the conversation itself will sharpen your brief.",
  },
  {
    q: "Do you handle execution or only design?",
    a: "Both. You can engage us for design only, or choose our turnkey service where we manage vendors, procurement, site supervision and final styling.",
  },
  {
    q: "Do you work outside Bangalore?",
    a: "Yes. We regularly deliver projects in Mumbai, Pune, Hyderabad, Chennai, Delhi and Goa, with on-site supervision throughout execution.",
  },
];
