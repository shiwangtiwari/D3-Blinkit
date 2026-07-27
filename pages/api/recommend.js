import Anthropic from "@anthropic-ai/sdk";

// Model toggle: set MODEL=haiku or MODEL=sonnet in .env.local
// Default is sonnet for quality
const MODEL_MAP = {
  haiku:  "claude-haiku-4-5",
  sonnet: "claude-sonnet-4-6",
};
const selectedModel = MODEL_MAP[process.env.MODEL] || "claude-sonnet-4-6";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function detectCategory(name) {
  const n = name.toLowerCase();
  if (/milk|butter|cheese|curd|paneer|cream|ghee|yogurt|dahi/.test(n))            return "dairy";
  if (/chips|kurkure|bingo|lay|cookie|biscuit|namkeen|snack|maggi|noodle|hide.*seek|peanut butter/.test(n)) return "snacks";
  if (/drink|juice|water|tea|coffee|thums|pepsi|cola|soda|coke/.test(n))          return "beverages";
  if (/baby|diaper|wipe|nan|johnson|pamper|infant/.test(n))                        return "baby_care";
  if (/vim|harpic|colin|lizol|scotch.*brite|cleaner|detergent|scrub|garbage|tissue|sponge/.test(n)) return "home_cleaning";
  if (/shampoo|conditioner|facewash|face.*wash|soap|toothpaste|lotion|body.*wash|deodorant|coconut.*oil|parachute|dove|colgate|dettol|moistur/.test(n)) return "personal_care";
  if (/dog|cat|pet|pedigree|whiskas|drool|wahl/.test(n))                           return "pet_supplies";
  if (/protein|whey|oat|chia|almond.*milk|greek.*yogurt|supplement|vitamin|chyawanprash/.test(n)) return "health_wellness";
  if (/rice|dal|flour|atta|sugar|oil|masala|spice|bread|egg|salt|corn|sauce|pasta|tomato|onion|potato|vegetable|fruit|ghee|dry.*fruit|sweet/.test(n)) return "grocery_staples";
  return "grocery_staples";
}

function buildTargetContext(items) {
  const existingCats = [...new Set(items.map((i) => detectCategory(i.name)))];
  const aov = items.reduce((s, i) => s + i.price * i.qty, 0);

  const hasBaby      = existingCats.includes("baby_care");
  const hasCleaning  = existingCats.includes("home_cleaning");
  const hasDairy     = existingCats.includes("dairy");
  const hasStaples   = existingCats.includes("grocery_staples");
  const hasSnacks    = existingCats.includes("snacks");
  const hasPersonal  = existingCats.includes("personal_care");
  const hasBeverages = existingCats.includes("beverages");
  const hasPet       = existingCats.includes("pet_supplies");
  const hasHealth    = existingCats.includes("health_wellness");

  const householdGap    = hasCleaning && !hasPersonal;
  const isMorningBasket = hasDairy || hasBeverages || (hasStaples && items.some((i) => /bread|egg|coffee|tea/.test(i.name.toLowerCase())));
  const isSnackBasket   = hasSnacks && existingCats.length <= 2;
  const isHealthBasket  = hasHealth || (hasStaples && items.some((i) => /oat|chia|protein|almond/.test(i.name.toLowerCase())));
  const aovTier         = aov >= 500 ? "premium" : aov >= 200 ? "mid" : "value";

  const ALL_TARGETS = ["personal_care", "home_cleaning", "pet_supplies", "baby_care", "health_wellness", "stationery", "beverages", "snacks", "grocery_staples"];
  const targetCats = ALL_TARGETS.filter((c) => !existingCats.includes(c));

  const ranked = [...targetCats].sort((a, b) => {
    let sA = 0, sB = 0;
    if (householdGap    && a === "personal_care")   sA += 5;
    if (householdGap    && b === "personal_care")   sB += 5;
    if (hasBaby         && a === "home_cleaning")   sA += 4;
    if (hasBaby         && b === "home_cleaning")   sB += 4;
    if (isMorningBasket && a === "health_wellness") sA += 3;
    if (isMorningBasket && b === "health_wellness") sB += 3;
    if (isSnackBasket   && a === "personal_care")   sA += 3;
    if (isSnackBasket   && b === "personal_care")   sB += 3;
    if (hasStaples      && a === "personal_care")   sA += 2;
    if (hasStaples      && b === "personal_care")   sB += 2;
    if (isHealthBasket  && a === "personal_care")   sA += 2;
    if (isHealthBasket  && b === "personal_care")   sB += 2;
    if (hasPet          && a === "home_cleaning")   sA += 2;
    if (hasPet          && b === "home_cleaning")   sB += 2;
    return sB - sA;
  });

  return { existingCats, targetCats: ranked.slice(0, 3), aovTier, isMorningBasket, hasBaby, householdGap, aov };
}

function formatCategory(cat) {
  if (!cat) return cat;
  return cat
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace("And", "&");
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { items } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0)
    return res.status(400).json({ error: "No items provided" });

  const ctx = buildTargetContext(items);
  const basketStr = items.map((i) => `${i.name} (Rs.${i.price})`).join(", ");
  const targets = ctx.targetCats.join(", ");

  const system = `You are Blinkit Smart Basket AI. Return ONLY valid JSON, no markdown, no explanation.

Basket: ${basketStr}
Existing categories: ${ctx.existingCats.join(", ")}
Target new categories: ${targets}
AOV tier: ${ctx.aovTier}

Return this exact JSON:
{
  "recs": [exactly 3 products, one per target category, from 3 DIFFERENT brands],
  "brandRecs": [exactly 3 brand objects, brands MUST be completely different from brands in recs above]
}

Product fields: name, brand, brandDomain, weight, category, rating (number), reviews (string like "21.3k"), price (number), discount (null or "X% off"), social_proof (max 8 words, cite basket similarity, no em dashes, no generic phrases like "great choice" or "perfect for you"), reason (exactly two sentences of roughly equal length, 8-10 words each, together expressing one single reason this product fits this basket, no em dashes, no phrases like "aligns with" or "tailored for" or "curated for" or "based on your preferences" or "personalized for" or "designed to", write like a human Blinkit merchandiser not an AI assistant), imageQuery (5-6 word product image search)

BrandRec fields: brandName, brandDomain, products (array of EXACTLY 3 products using same fields above, no brand or brandDomain needed inside each product)

IMPORTANT RULES:
- category field must be human readable: "Personal Care", "Home Cleaning", "Health & Wellness", "Pet Supplies", "Baby Care", "Stationery", "Snacks", "Beverages"
- All products must be real Indian FMCG brands available on Blinkit
- brandRecs brands must be COMPLETELY DIFFERENT from recs brands - no overlap at all
- Each brandRec MUST have EXACTLY 3 products
- Vary brand choices - avoid always defaulting to Dove, Himalaya, Dettol
- imageQuery should be specific: "Dove shampoo bottle white" not just "shampoo"`;

  try {
    const msg = await client.messages.create({
      model: selectedModel,
      max_tokens: 2400,
      system,
      messages: [{
        role: "user",
        content: `Smart Basket picks for: ${basketStr}. New categories: ${targets}.`,
      }],
    });

    let raw = msg.content[0].text.trim();
    raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/i, "").trim();
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start >= 0 && end > start) raw = raw.slice(start, end + 1);

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      console.error("Parse error. Model:", selectedModel, "Raw:", raw.slice(0, 400));
      throw new Error("JSON parse failed: " + e.message);
    }

    const cleanProduct = (p) => ({ ...p, category: formatCategory(p.category) });

    const recs = Array.isArray(parsed.recs) ? parsed.recs.filter(Boolean).map(cleanProduct) : [];
    const brandRecs = Array.isArray(parsed.brandRecs)
      ? parsed.brandRecs.filter(Boolean).map((b) => ({
          ...b,
          products: Array.isArray(b.products) ? b.products.filter(Boolean).map(cleanProduct) : [],
        }))
      : [];

    if (recs.length === 0) throw new Error("Empty recs from model: " + selectedModel);

    console.log(`Model: ${selectedModel} | recs: ${recs.length} | brandRecs: ${brandRecs.length}`);
    return res.status(200).json({ recs, brandRecs });
  } catch (err) {
    console.error("Recommend error:", err.message);
    return res.status(500).json({ error: err.message });
  }
}