// Hard-coded brand logo components for top Indian FMCG brands
// Each returns a React element — inline SVG or styled div
// Falls back to a colored brand pill for unknown brands

export const BRAND_CONFIGS = {
  "Dabur": {
    bg: "#E31E25", text: "#fff", short: "Dabur",
  },
  "Lizol": {
    bg: "#0057A8", text: "#fff", short: "Lizol",
  },
  "Harpic": {
    bg: "#003DA5", text: "#fff", short: "Harpic",
  },
  "Mamaearth": {
    bg: "#4CAF50", text: "#fff", short: "mama\nearth",
  },
  "Himalaya": {
    bg: "#007A3D", text: "#fff", short: "Himalaya",
  },
  "Dove": {
    bg: "#F5F0EB", text: "#B8860B", short: "dove",
  },
  "Dettol": {
    bg: "#006633", text: "#fff", short: "Dettol",
  },
  "Colgate": {
    bg: "#CC0000", text: "#fff", short: "Colgate",
  },
  "Nivea": {
    bg: "#003478", text: "#fff", short: "NIVEA",
  },
  "Pedigree": {
    bg: "#E31837", text: "#fff", short: "PEDIGREE",
  },
  "Whiskas": {
    bg: "#6A1694", text: "#fff", short: "whiskas",
  },
  "Johnson's": {
    bg: "#CC0000", text: "#fff", short: "J&J",
  },
  "Johnsons": {
    bg: "#CC0000", text: "#fff", short: "J&J",
  },
  "Pampers": {
    bg: "#0071CE", text: "#fff", short: "Pampers",
  },
  "Vim": {
    bg: "#007A3D", text: "#fff", short: "vim",
  },
  "Ariel": {
    bg: "#003DA5", text: "#FFD700", short: "Ariel",
  },
  "Saffola": {
    bg: "#E8001C", text: "#fff", short: "Saffola",
  },
  "Amul": {
    bg: "#E8001C", text: "#FFD700", short: "AMUL",
  },
  "Britannia": {
    bg: "#CC0000", text: "#fff", short: "Britannia",
  },
  "Nestle": {
    bg: "#003DA5", text: "#fff", short: "Nestlé",
  },
  "Scotch-Brite": {
    bg: "#FFD700", text: "#333", short: "3M",
  },
  "Pears": {
    bg: "#F5A623", text: "#fff", short: "Pears",
  },
  "Lifebuoy": {
    bg: "#CC0000", text: "#fff", short: "Lifebuoy",
  },
  "Fiama": {
    bg: "#9B59B6", text: "#fff", short: "Fiama",
  },
  "Head & Shoulders": {
    bg: "#003DA5", text: "#fff", short: "H&S",
  },
  "Pantene": {
    bg: "#003DA5", text: "#FFD700", short: "Pantene",
  },
  "Clinic Plus": {
    bg: "#CC0000", text: "#fff", short: "Clinic+",
  },
  "Tresemme": {
    bg: "#1A1A1A", text: "#fff", short: "TRESemmé",
  },
  "Sunsilk": {
    bg: "#F5A623", text: "#fff", short: "sunsilk",
  },
  "Biotique": {
    bg: "#2E7D32", text: "#fff", short: "bio",
  },
  "WD-40": {
    bg: "#003DA5", text: "#FFD700", short: "WD-40",
  },
  "Henko": {
    bg: "#003DA5", text: "#fff", short: "Henko",
  },
  "Surf Excel": {
    bg: "#0057A8", text: "#fff", short: "Surf",
  },
  "Comfort": {
    bg: "#4A90D9", text: "#fff", short: "Comfort",
  },
  "Rin": {
    bg: "#0057A8", text: "#fff", short: "Rin",
  },
  "Tide": {
    bg: "#FF6B00", text: "#fff", short: "tide",
  },
  "Pedigree": {
    bg: "#E31837", text: "#fff", short: "PEDIGREE",
  },
  "Royal Canin": {
    bg: "#8B0000", text: "#fff", short: "RC",
  },
  "Drools": {
    bg: "#FF6B00", text: "#fff", short: "Drools",
  },
  "Purina": {
    bg: "#CC0000", text: "#fff", short: "Purina",
  },
  "Ensure": {
    bg: "#FFD700", text: "#003DA5", short: "Ensure",
  },
  "Horlicks": {
    bg: "#8B4513", text: "#fff", short: "Horlicks",
  },
  "Bournvita": {
    bg: "#8B4513", text: "#fff", short: "Bournvita",
  },
  "Complan": {
    bg: "#CC0000", text: "#fff", short: "Complan",
  },
  "Protinex": {
    bg: "#FF6B00", text: "#fff", short: "Protinex",
  },
  "Doms": {
    bg: "#FF6B00", text: "#fff", short: "DOMS",
  },
  "Classmate": {
    bg: "#003DA5", text: "#fff", short: "Classmate",
  },
  "Reynolds": {
    bg: "#CC0000", text: "#fff", short: "Reynolds",
  },
  "Natraj": {
    bg: "#FFD700", text: "#333", short: "Natraj",
  },
  "Cello": {
    bg: "#003DA5", text: "#fff", short: "Cello",
  },
};

// Normalize brand name for lookup
function normalizeBrand(name) {
  if (!name) return "";
  // Try exact match first
  if (BRAND_CONFIGS[name]) return name;
  // Try case-insensitive
  const lower = name.toLowerCase();
  for (const key of Object.keys(BRAND_CONFIGS)) {
    if (key.toLowerCase() === lower) return key;
  }
  // Try partial match (brand name contains key or key contains brand name)
  for (const key of Object.keys(BRAND_CONFIGS)) {
    if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower)) return key;
  }
  return null;
}

export function getBrandConfig(brandName) {
  const key = normalizeBrand(brandName);
  if (key) return { ...BRAND_CONFIGS[key], matched: true };
  // Unknown brand: generate a consistent color from name
  const colors = ["#0C831F", "#003DA5", "#CC0000", "#6A1694", "#FF6B00", "#007A3D", "#8B4513"];
  let hash = 0;
  for (let i = 0; i < (brandName || "").length; i++) hash = (hash * 31 + brandName.charCodeAt(i)) | 0;
  const bg = colors[Math.abs(hash) % colors.length];
  const short = brandName?.slice(0, 6) || "?";
  return { bg, text: "#fff", short, matched: false };
}
