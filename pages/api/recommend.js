import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Map basket items to their broad category
function detectCategory(name) {
  const n = name.toLowerCase();
  if (/milk|butter|cheese|curd|paneer|cream|ghee/.test(n))         return "dairy";
  if (/chips|kurkure|bingo|lay|cookie|biscuit|namkeen|snack/.test(n)) return "snacks";
  if (/drink|juice|water|tea|coffee|thums|pepsi|cola|soda/.test(n))   return "beverages";
  if (/pamper|baby|nestle.*nan|johnson|diaper|wipe/.test(n))          return "baby_care";
  if (/vim|harpic|colin|lizol|scotch.*brite|cleaner|detergent/.test(n)) return "home_cleaning";
  if (/rice|dal|flour|atta|sugar|oil|masala|spice|bread|egg/.test(n))   return "grocery_staples";
  return "grocery_staples";
}

// Cross-category discovery map — what NEW categories should each basket unlock?
const CROSS_CATEGORY_MAP = {
  dairy:           ["personal_care", "home_cleaning", "pet_supplies", "baby_care"],
  snacks:          ["personal_care", "home_cleaning", "pet_supplies", "stationery"],
  beverages:       ["personal_care", "home_cleaning", "baby_care", "pet_supplies"],
  baby_care:       ["home_cleaning", "personal_care", "grocery_staples", "pet_supplies"],
  home_cleaning:   ["personal_care", "baby_care", "pet_supplies", "grocery_staples"],
  grocery_staples: ["personal_care", "home_cleaning", "pet_supplies", "baby_care"],
};

const CATEGORY_EXAMPLES = {
  personal_care:   "shampoo, face wash, body lotion, toothpaste, deodorant, sunscreen",
  home_cleaning:   "floor cleaner, toilet cleaner, dish soap, glass cleaner, scrub pads",
  pet_supplies:    "Pedigree dog food, Whiskas cat food, pet shampoo, chew toys",
  baby_care:       "baby wipes, diapers, baby soap, baby powder, teething toys",
  grocery_staples: "atta, rice, dal, cooking oil, spices, sugar, salt",
  stationery:      "notebooks, pens, sticky notes, correction fluid, stapler",
};

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { items } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "No items provided" });
  }

  // Detect existing categories in basket
  const existingCategories = [...new Set(items.map((i) => detectCategory(i.name)))];

  // Find target cross-categories (not already in basket)
  const allTargets = existingCategories
    .flatMap((cat) => CROSS_CATEGORY_MAP[cat] || [])
    .filter((cat) => !existingCategories.includes(cat));
  const targetCategories = [...new Set(allTargets)].slice(0, 3);

  const basketStr = items.map((i) => `${i.name} (${i.weight})`).join(", ");
  const targetDesc = targetCategories
    .map((cat) => `${cat.replace(/_/g, " ")} (e.g. ${CATEGORY_EXAMPLES[cat] || cat})`)
    .join("; ");

  const system = `You are the Blinkit Smart Basket AI. Your job is cross-category discovery — helping users who are locked in 2-3 categories discover entirely new product categories on Blinkit.

STRICT RULES:
1. Suggest exactly 3 products — one from each of these target categories: ${targetDesc}
2. Each product MUST be from a completely different category than what is in the basket
3. Products must be real Indian FMCG brands available on Blinkit
4. Social proof must reference basket similarity (e.g. "Added by 68% of users who order milk regularly")
5. Reason must explain why THIS basket makes this product a good fit — be specific, not generic

Respond ONLY with a valid JSON array, no markdown, no explanation:
[{"emoji":"🧴","name":"Dove Body Lotion","weight":"250 ml","category":"Personal Care","rating":4.5,"reviews":"21,304","price":189,"social_proof":"Added by 64% of users with similar grocery baskets.","reason":"Most daily grocery shoppers already have this on their list — just not on Blinkit yet."}]`;

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 800,
      system,
      messages: [
        {
          role: "user",
          content: `Current basket: ${basketStr}. Existing categories: ${existingCategories.join(", ")}. Suggest 3 products from these new categories: ${targetCategories.join(", ")}.`,
        },
      ],
    });

    let raw = msg.content[0].text.trim();
    if (raw.startsWith("```")) {
      raw = raw.split("```")[1];
      if (raw.startsWith("json")) raw = raw.slice(4);
    }
    const recs = JSON.parse(raw.trim());
    return res.status(200).json({ recs });
  } catch (err) {
    console.error("Recommend error:", err);
    return res.status(500).json({ error: err.message });
  }
}
