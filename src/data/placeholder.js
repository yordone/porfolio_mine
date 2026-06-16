// =============================================
// PLACEHOLDER DATA — swap with Supabase later
// =============================================

export const profile = {
  name: 'Sebastian Yordan Pratama',
  logo: 'YRDN',
  portrait: '/portrait.png',
  headline: 'Designing\nclarity\nfrom\ncomplexity.',
  headlineAccent: 'clarity', // word to render in italic + accent color
  tagline:
    'UI/UX & Graphic Designer based in Indonesia. Turning ideas into intentional, human-centered experiences.',
  bio: "I'm a UI/UX and Graphic Designer who believes that great design is invisible — it just feels right. My work lives at the intersection of structure, type, and human behavior.",
  location: 'Salatiga, Indonesia',
  email: 'hello@yourname.com',
  available: true,
  cvLink: '/cv.pdf',
  socials: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com'
  }
};

export const projects = [
  {
    id: '1',
    slug: 'kopi-co-brand-identity',
    title: 'Kopi & Co. Brand Identity',
    category: 'Branding',
    year: 2025,
    order: 1,
    link: 'https://behance.net',
  },
  {
    id: '2',
    slug: 'ruang-property-app',
    title: 'Ruang — Property App',
    category: 'UI/UX',
    year: 2024,
    order: 2,
  },
  {
    id: '3',
    slug: 'arkana-design-system',
    title: 'Arkana Design System',
    category: 'Systems',
    year: 2024,
    order: 3,
  },
  {
    id: '4',
    slug: 'tempo-music-platform',
    title: 'Tempo Music Platform',
    category: 'Product Design',
    year: 2023,
    order: 4,
  },
];

export const skills = [
  { id: '1', name: 'Figma', order: 1 },
  { id: '2', name: 'Adobe Illustrator', order: 2 },
  { id: '3', name: 'Prototyping', order: 3 },
  { id: '4', name: 'Brand Identity', order: 4 },
  { id: '5', name: 'Design Systems', order: 5 },
  { id: '6', name: 'Web Design', order: 6 },
];
