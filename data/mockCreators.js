export const realCreators = [
  {
    id: "cami-fit-gchu",
    name: "Cami Fit",
    handle: "@cami.fit",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80",
    city: "Gualeguaychú",
    province: "Entre Ríos",
    country: "Argentina",
    category: "Fitness",
    languages: ["Español"],
    platforms: ["Instagram", "TikTok"],
    followers: 18400,
    engagement: 4.8,
    acceptsBarter: true,
    acceptsPaid: true,
    contactLocked: true
  },
  {
    id: "santi-cocina",
    name: "Santi Cocina",
    handle: "@santi.cocina",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80",
    city: "Gualeguaychú",
    province: "Entre Ríos",
    country: "Argentina",
    category: "Gastronomía",
    languages: ["Español"],
    platforms: ["Instagram", "YouTube"],
    followers: 3200,
    engagement: 7.2,
    acceptsBarter: true,
    acceptsPaid: false,
    contactLocked: true
  },
  {
    id: "lu-model",
    name: "Lu Model",
    handle: "@lu.model",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=80",
    city: "Buenos Aires",
    province: "CABA",
    country: "Argentina",
    category: "Moda",
    languages: ["Español", "Inglés"],
    platforms: ["Instagram"],
    followers: 64200,
    engagement: 3.1,
    acceptsBarter: false,
    acceptsPaid: true,
    contactLocked: true
  },
  {
    id: "tech-nico",
    name: "Tech Nico",
    handle: "@tech.nico",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=80",
    city: "Córdoba",
    province: "Córdoba",
    country: "Argentina",
    category: "Tecnología",
    languages: ["Español"],
    platforms: ["TikTok", "YouTube"],
    followers: 25800,
    engagement: 5.6,
    acceptsBarter: true,
    acceptsPaid: true,
    contactLocked: true
  },
  {
    id: "jardin-lau",
    name: "Jardín Lau",
    handle: "@jardin.lau",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80",
    city: "Rosario",
    province: "Santa Fe",
    country: "Argentina",
    category: "Jardinería",
    languages: ["Español"],
    platforms: ["Instagram", "TikTok"],
    followers: 9100,
    engagement: 6.4,
    acceptsBarter: true,
    acceptsPaid: true,
    contactLocked: true
  },
  {
    id: "game-uru",
    name: "Game UY",
    handle: "@game.uy",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=80",
    city: "Montevideo",
    province: "Montevideo",
    country: "Uruguay",
    category: "Gaming",
    languages: ["Español"],
    platforms: ["Twitch", "TikTok"],
    followers: 13400,
    engagement: 4.2,
    acceptsBarter: true,
    acceptsPaid: true,
    contactLocked: true
  },
  {
    id: "viajes-meli",
    name: "Meli Viajes",
    handle: "@meli.viajes",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
    city: "Mendoza",
    province: "Mendoza",
    country: "Argentina",
    category: "Viajes",
    languages: ["Español", "Portugués"],
    platforms: ["Instagram", "TikTok"],
    followers: 47800,
    engagement: 4.9,
    acceptsBarter: true,
    acceptsPaid: true,
    contactLocked: true
  },
  {
    id: "autos-tomi",
    name: "Autos Tomi",
    handle: "@autos.tomi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80",
    city: "Paraná",
    province: "Entre Ríos",
    country: "Argentina",
    category: "Autos",
    languages: ["Español"],
    platforms: ["YouTube", "Instagram"],
    followers: 22100,
    engagement: 3.7,
    acceptsBarter: false,
    acceptsPaid: true,
    contactLocked: true
  }
];
const categories = [
  "Fitness",
  "Gastronomía",
  "Moda",
  "Tecnología",
  "Gaming",
  "Viajes",
  "Autos",
  "Jardinería",
];

const provinces = [
  "Entre Ríos",
  "Buenos Aires",
  "CABA",
  "Santa Fe",
  "Córdoba",
  "Mendoza",
  "Montevideo",
];

const cities = {
  "Entre Ríos": ["Gualeguaychú", "Paraná", "Concordia"],
  "Buenos Aires": ["La Plata", "Mar del Plata"],
  "CABA": ["Buenos Aires"],
  "Santa Fe": ["Rosario", "Santa Fe"],
  "Córdoba": ["Córdoba"],
  "Mendoza": ["Mendoza"],
  "Montevideo": ["Montevideo"],
};

const extraCreators = Array.from({ length: 120 }).map((_, i) => {
  const province =
    provinces[Math.floor(Math.random() * provinces.length)];

  const city =
    cities[province][
      Math.floor(Math.random() * cities[province].length)
    ];

  const category =
    categories[Math.floor(Math.random() * categories.length)];

  return {
    id: `mock-${i}`,
    name: `Creator ${i + 1}`,
    handle: `@creator${i + 1}`,
    avatar: `https://i.pravatar.cc/400?img=${(i % 70) + 1}`,
    city,
    province,
    country: province === "Montevideo" ? "Uruguay" : "Argentina",
    category,
    languages: ["Español"],
    platforms: ["Instagram"],
    followers: Math.floor(Math.random() * 100000) + 500,
    engagement:
      Number((Math.random() * 8 + 1).toFixed(1)),
    acceptsBarter: true,
    acceptsPaid: true,
    contactLocked: true,
  };
});

export const mockCreators = [
  ...realCreators,
  ...extraCreators,
];