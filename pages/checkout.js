import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import { BASKETS, DEFAULT_RECS } from "../lib/baskets";
import { getBrandConfig } from "../lib/brandLogos";

const BLINKIT_FAVICON = "data:image/png;base64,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";

// ── Same-category "You might also like" pool ─────────────────────────────
// These appear in the recs section based on what's already in the cart
// Cross-category suggestions only happen via the AI nudge (Smart Basket)
const SAME_CAT_POOL = {
  dairy: [
    { name:"Amul Malai Paneer", weight:"200 g", category:"Dairy", rating:4.5, reviews:"18,204", price:89, discount:null, imageQuery:"paneer block", social_proof:"", reason:"" },
    { name:"Epigamia Greek Yogurt Mango", weight:"90 g", category:"Dairy", rating:4.4, reviews:"12,331", price:45, discount:null, imageQuery:"greek yogurt cup mango", social_proof:"", reason:"" },
    { name:"Mother Dairy Mishti Doi", weight:"100 g", category:"Dairy", rating:4.3, reviews:"8,119", price:22, discount:null, imageQuery:"mishti doi cup", social_proof:"", reason:"" },
    { name:"Amul Processed Cheese Slices", weight:"200 g", category:"Dairy", rating:4.5, reviews:"21,004", price:99, discount:"5% off", imageQuery:"amul cheese slices pack", social_proof:"", reason:"" },
  ],
  snacks: [
    { name:"Kurkure Masala Munch", weight:"75 g", category:"Snacks", rating:4.5, reviews:"44,221", price:20, discount:null, imageQuery:"kurkure masala munch pack", social_proof:"", reason:"" },
    { name:"Lays India's Magic Masala", weight:"48 g", category:"Snacks", rating:4.6, reviews:"62,004", price:20, discount:null, imageQuery:"lays magic masala chips", social_proof:"", reason:"" },
    { name:"Cadbury Dairy Milk Silk", weight:"60 g", category:"Snacks", rating:4.7, reviews:"38,119", price:75, discount:"10% off", imageQuery:"cadbury dairy milk silk bar", social_proof:"", reason:"" },
    { name:"Bingo Mad Angles Achaari Masti", weight:"90 g", category:"Snacks", rating:4.4, reviews:"19,882", price:30, discount:null, imageQuery:"bingo mad angles chips", social_proof:"", reason:"" },
  ],
  beverages: [
    { name:"Coca-Cola Classic", weight:"750 ml", category:"Beverages", rating:4.6, reviews:"55,002", price:40, discount:null, imageQuery:"coca cola bottle", social_proof:"", reason:"" },
    { name:"Tropicana Orange Juice", weight:"1 L", category:"Beverages", rating:4.4, reviews:"22,118", price:130, discount:null, imageQuery:"tropicana orange juice pack", social_proof:"", reason:"" },
    { name:"Red Bull Energy Drink", weight:"250 ml", category:"Beverages", rating:4.5, reviews:"28,004", price:125, discount:"Buy 2 get 10% off", imageQuery:"red bull can energy drink", social_proof:"", reason:"" },
    { name:"Bisleri Mineral Water", weight:"1 L", category:"Beverages", rating:4.7, reviews:"91,003", price:20, discount:null, imageQuery:"bisleri water bottle", social_proof:"", reason:"" },
  ],
  grocery_staples: [
    { name:"Aashirvaad Atta Multigrain", weight:"5 kg", category:"Grocery", rating:4.5, reviews:"38,229", price:285, discount:null, imageQuery:"aashirvaad multigrain atta bag", social_proof:"", reason:"" },
    { name:"Tata Sampann Toor Dal", weight:"500 g", category:"Grocery", rating:4.4, reviews:"22,104", price:70, discount:null, imageQuery:"toor dal packet", social_proof:"", reason:"" },
    { name:"MDH Chana Masala", weight:"100 g", category:"Grocery", rating:4.6, reviews:"31,008", price:42, discount:null, imageQuery:"mdh chana masala packet", social_proof:"", reason:"" },
    { name:"Maggi 2-Minute Noodles", weight:"70 g x 4", category:"Grocery", rating:4.7, reviews:"88,004", price:56, discount:null, imageQuery:"maggi noodles pack", social_proof:"", reason:"" },
  ],
  personal_care: [
    { name:"Himalaya Purifying Neem Face Wash", weight:"150 ml", category:"Personal Care", rating:4.5, reviews:"38,291", price:99, discount:null, imageQuery:"himalaya neem face wash tube", social_proof:"", reason:"" },
    { name:"Nivea Soft Light Moisturiser", weight:"200 ml", category:"Personal Care", rating:4.4, reviews:"29,447", price:179, discount:"15% off", imageQuery:"nivea soft moisturiser cream jar", social_proof:"", reason:"" },
    { name:"Parachute Coconut Oil", weight:"200 ml", category:"Personal Care", rating:4.6, reviews:"44,118", price:85, discount:null, imageQuery:"parachute coconut oil bottle", social_proof:"", reason:"" },
    { name:"Gillette Mach3 Razor", weight:"1 pcs", category:"Personal Care", rating:4.5, reviews:"21,003", price:199, discount:null, imageQuery:"gillette mach3 razor", social_proof:"", reason:"" },
  ],
  home_cleaning: [
    { name:"Colin Glass and Surface Cleaner", weight:"500 ml", category:"Home Cleaning", rating:4.5, reviews:"28,004", price:95, discount:null, imageQuery:"colin surface cleaner spray bottle", social_proof:"", reason:"" },
    { name:"Ariel Matic Powder Detergent", weight:"1 kg", category:"Home Cleaning", rating:4.6, reviews:"33,119", price:239, discount:"10% off", imageQuery:"ariel detergent powder box", social_proof:"", reason:"" },
    { name:"Scotch-Brite Scrub Pad", weight:"3 pcs", category:"Home Cleaning", rating:4.5, reviews:"19,882", price:45, discount:null, imageQuery:"scotch brite scrub pad green", social_proof:"", reason:"" },
    { name:"Dettol Antiseptic Liquid", weight:"250 ml", category:"Home Cleaning", rating:4.7, reviews:"52,003", price:89, discount:null, imageQuery:"dettol antiseptic liquid bottle", social_proof:"", reason:"" },
  ],
  baby_care: [
    { name:"Johnson Baby Powder Mild", weight:"200 g", category:"Baby Care", rating:4.6, reviews:"22,004", price:149, discount:null, imageQuery:"johnson baby powder bottle", social_proof:"", reason:"" },
    { name:"Huggies Wonder Pants Medium", weight:"30 pcs", category:"Baby Care", rating:4.5, reviews:"18,119", price:449, discount:"5% off", imageQuery:"huggies wonder pants pack", social_proof:"", reason:"" },
    { name:"Mamaearth Baby Face Cream", weight:"60 g", category:"Baby Care", rating:4.4, reviews:"11,002", price:199, discount:null, imageQuery:"mamaearth baby cream tube", social_proof:"", reason:"" },
  ],
  pet_supplies: [
    { name:"Whiskas Adult Cat Food Ocean Fish", weight:"480 g", category:"Pet Supplies", rating:4.3, reviews:"11,209", price:199, discount:null, imageQuery:"whiskas cat food pouch", social_proof:"", reason:"" },
    { name:"Drools Dog Treat Chicken", weight:"100 g", category:"Pet Supplies", rating:4.5, reviews:"14,003", price:120, discount:null, imageQuery:"drools dog treat pack", social_proof:"", reason:"" },
  ],
  health_wellness: [
    { name:"Dabur Honey Pure", weight:"250 g", category:"Health & Wellness", rating:4.6, reviews:"42,119", price:149, discount:null, imageQuery:"dabur honey bottle", social_proof:"", reason:"" },
    { name:"Centrum Adults Multivitamin", weight:"30 tabs", category:"Health & Wellness", rating:4.3, reviews:"9,441", price:449, discount:"5% off", imageQuery:"centrum multivitamin bottle", social_proof:"", reason:"" },
    { name:"Saffola Oats Classic", weight:"500 g", category:"Health & Wellness", rating:4.5, reviews:"28,004", price:99, discount:null, imageQuery:"saffola oats pack", social_proof:"", reason:"" },
  ],
};

function detectItemCategory(name) {
  const n = name.toLowerCase();
  if (/milk|butter|cheese|curd|paneer|cream|ghee|yogurt|dahi/.test(n))               return "dairy";
  if (/chips|kurkure|bingo|lay|cookie|biscuit|namkeen|snack|maggi|noodle|hide.*seek|peanut butter|chocolate|cadbury/.test(n)) return "snacks";
  if (/drink|juice|water|tea|coffee|thums|pepsi|cola|soda|coke|tropicana|red bull/.test(n)) return "beverages";
  if (/baby|diaper|wipe|nan|johnson.*baby|pamper|infant/.test(n))                     return "baby_care";
  if (/vim|harpic|colin|lizol|scotch.*brite|cleaner|detergent|scrub|garbage|ariel|dettol/.test(n)) return "home_cleaning";
  if (/shampoo|conditioner|facewash|face.*wash|soap|toothpaste|lotion|body.*wash|deodorant|coconut.*oil|parachute|dove|colgate|dettol.*soap|moistur|gillette/.test(n)) return "personal_care";
  if (/dog|cat|pet|pedigree|whiskas|drool|wahl/.test(n))                              return "pet_supplies";
  if (/protein|whey|oat|chia|almond.*milk|supplement|vitamin|chyawanprash|dabur.*honey|saffola.*oat|honey/.test(n)) return "health_wellness";
  return "grocery_staples";
}

function getSameCategoryRecs(cartItems) {
  // Count categories in cart to find the dominant one
  const catCounts = {};
  for (const item of cartItems) {
    const cat = detectItemCategory(item.name);
    catCounts[cat] = (catCounts[cat] || 0) + item.qty;
  }
  // Sort by frequency
  const sortedCats = Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a]);

  // Pick up to 3 products from the dominant categories
  const picked = [];
  const usedNames = new Set(cartItems.map(i => i.name.toLowerCase()));

  for (const cat of sortedCats) {
    const pool = SAME_CAT_POOL[cat] || [];
    const available = pool.filter(p => !usedNames.has(p.name.toLowerCase()));
    if (available.length > 0 && picked.length < 3) {
      // Pick random product from this category pool
      const item = available[Math.floor(Math.random() * available.length)];
      picked.push(item);
      usedNames.add(item.name.toLowerCase());
    }
    if (picked.length >= 3) break;
  }

  // Fill remaining slots from grocery_staples if needed
  if (picked.length < 3) {
    const fill = (SAME_CAT_POOL.grocery_staples || []).filter(p => !usedNames.has(p.name.toLowerCase()));
    for (const f of fill) {
      if (picked.length >= 3) break;
      picked.push(f);
    }
  }

  return picked.slice(0, 3);
}

function stars(r) {
  const full = Math.floor(r);
  const half = r - full >= 0.3 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

// Picsum gives consistent, fast, real-looking product-style images
// We use imageQuery length as a stable seed so same product always gets same image
function getImageSeed(imageQuery) {
  if (!imageQuery) return 1;
  let hash = 0;
  for (let i = 0; i < imageQuery.length; i++) {
    hash = ((hash << 5) - hash) + imageQuery.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % 1000;
}

// Map category to a relevant Picsum photo ID range
// These are hand-picked Picsum IDs that look like product/grocery photos
const CATEGORY_PHOTO_IDS = {
  "Personal Care":   [1006, 167, 356, 312, 404],
  "Home Cleaning":   [358, 373, 380, 416, 417],
  "Pet Supplies":    [200, 206, 219, 237, 247],
  "Baby Care":       [165, 177, 185, 195, 201],
  "Health & Wellness": [306, 312, 344, 365, 376],
  "Stationery":      [159, 164, 180, 182, 210],
  "Spices":          [431, 432, 445, 452, 470],
  "Edible Oils":     [431, 437, 445, 457, 461],
  "Cleaners":        [358, 362, 373, 380, 416],
};

function getProductImageUrl(imageQuery, category) {
  // Use a specific Unsplash photo via their direct CDN (no API key needed, these are stable URLs)
  // Mapping common FMCG products to real Unsplash photo IDs
  const productMap = {
    "shampoo": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=200&h=200&fit=crop",
    "face wash": "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=200&h=200&fit=crop",
    "facewash": "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=200&h=200&fit=crop",
    "hand wash": "https://images.unsplash.com/photo-1584515933487-779824d29309?w=200&h=200&fit=crop",
    "soap": "https://images.unsplash.com/photo-1547947037-f929a78b56d3?w=200&h=200&fit=crop",
    "toothpaste": "https://images.unsplash.com/photo-1559847844-d721426d6edc?w=200&h=200&fit=crop",
    "lotion": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop",
    "moisturiser": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop",
    "floor cleaner": "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=200&h=200&fit=crop",
    "toilet cleaner": "https://images.unsplash.com/photo-1585414006669-84f39b8f0f99?w=200&h=200&fit=crop",
    "detergent": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=200&h=200&fit=crop",
    "dishwash": "https://images.unsplash.com/photo-1585687433141-f40d68e16c87?w=200&h=200&fit=crop",
    "dog food": "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=200&h=200&fit=crop",
    "cat food": "https://images.unsplash.com/photo-1615789591457-74a63395c990?w=200&h=200&fit=crop",
    "diaper": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&h=200&fit=crop",
    "baby": "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200&h=200&fit=crop",
    "vitamin": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=200&h=200&fit=crop",
    "supplement": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=200&h=200&fit=crop",
    "chyawanprash": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=200&h=200&fit=crop",
    "notebook": "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&h=200&fit=crop",
    "pen": "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=200&h=200&fit=crop",
    "pencil": "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=200&h=200&fit=crop",
    "chilli powder": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop",
    "oil": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop",
    "deodorant": "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=200&h=200&fit=crop",
    "sunscreen": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop",
  };

  if (imageQuery) {
    const q = imageQuery.toLowerCase();
    for (const [keyword, url] of Object.entries(productMap)) {
      if (q.includes(keyword)) return url;
    }
  }

  // Category fallback
  if (category) {
    const catMap = {
      "Personal Care": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop",
      "Home Cleaning": "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=200&h=200&fit=crop",
      "Pet Supplies": "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=200&h=200&fit=crop",
      "Baby Care": "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200&h=200&fit=crop",
      "Health & Wellness": "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=200&h=200&fit=crop",
      "Stationery": "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&h=200&fit=crop",
      "Spices": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop",
      "Edible Oils": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop",
      "Cleaners": "https://images.unsplash.com/photo-1585414006669-84f39b8f0f99?w=200&h=200&fit=crop",
    };
    if (catMap[category]) return catMap[category];
  }

  // Final fallback: stable Picsum image
  const seed = getImageSeed(imageQuery || category || "product");
  return `https://picsum.photos/seed/${seed}/200/200`;
}

function ProductImg({ imageQuery, category, size = 80, alt = "" }) {
  const [src, setSrc] = useState(() => getProductImageUrl(imageQuery, category));
  const [fallbackUsed, setFallbackUsed] = useState(false);

  if (!src) {
    return (
      <div style={{
        width: size, height: size, background: "#F5F5F5", borderRadius: 10,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#CCC", fontSize: 20,
      }}>
        📦
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (!fallbackUsed) {
          setFallbackUsed(true);
          const seed = getImageSeed(imageQuery || "product");
          setSrc(`https://picsum.photos/seed/${seed}/200/200`);
        } else {
          setSrc(null);
        }
      }}
      style={{ width: size, height: size, objectFit: "cover", borderRadius: 10, display: "block" }}
    />
  );
}

function BrandLogo({ brandName, size = 32 }) {
  const config = getBrandConfig(brandName);
  const fontSize = size <= 32 ? 9 : 11;
  return (
    <div style={{
      width: size, height: size, borderRadius: 8,
      background: config.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <span style={{
        color: config.text,
        fontSize,
        fontWeight: 800,
        textAlign: "center",
        lineHeight: 1.15,
        padding: "0 2px",
        whiteSpace: "pre-line",
        letterSpacing: -0.3,
      }}>
        {config.short}
      </span>
    </div>
  );
}

export default function Checkout() {
  const router = useRouter();

  const [basket, setBasket]   = useState(null);
  const [items, setItems]     = useState([]);
  const [recs, setRecs]       = useState(DEFAULT_RECS);
  const [likedRecs, setLikedRecs] = useState({});
  const [tipAmt, setTipAmt]   = useState(0);

  // Nudge state: "hidden" | "card" | "sheet" | "dewdrop" | "thankyou"
  const [nudgeState, setNudgeState]         = useState("hidden");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisReady, setAnalysisReady]   = useState(false);
  const [selectedBrand, setSelectedBrand]   = useState(null);
  const [sheetLiked, setSheetLiked]         = useState({});
  const [addedFromSheet, setAddedFromSheet] = useState(false);

  // Dew drop drag
  const [dewY, setDewY]         = useState(null); // null = center
  const dewRef                  = useRef(null);
  const dragRef                 = useRef({ dragging: false, startY: 0, startDewY: 0 });

  const debounceRef   = useRef(null);
  const sheetAddRef   = useRef(false); // tracks if add happened from sheet (ref for closure safety)

  // Mount: pick basket and set same-category recs
  useEffect(() => {
    const picked = BASKETS[Math.floor(Math.random() * BASKETS.length)];
    setBasket(picked);
    const cartItems = picked.items.map((i) => ({ ...i }));
    setItems(cartItems);
    // Set same-category "You might also like" based on cart contents
    setRecs(getSameCategoryRecs(cartItems));
  }, []);

  // Background analysis
  const runAnalysis = useCallback(async (currentItems) => {
    if (!currentItems || currentItems.length === 0) return;
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: currentItems }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "API error");
      setAnalysisResult(data);
      setAnalysisReady(true);
    } catch (err) {
      console.error("Background analysis failed:", err);
    }
  }, []);

  // Fire once when basket is set
  useEffect(() => {
    if (items.length > 0) runAnalysis(items);
  }, [basket]); // eslint-disable-line

  // Refire on items change ONLY if not adding from sheet
  useEffect(() => {
    if (!basket) return;
    // Always update same-category recs when cart changes
    if (!sheetAddRef.current) {
      setRecs(getSameCategoryRecs(items));
    }
    if (sheetAddRef.current) return; // skip AI analysis if change came from sheet
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setAnalysisReady(false);
      runAnalysis(items);
    }, 800);
    return () => clearTimeout(debounceRef.current);
  }, [items]); // eslint-disable-line

  // Show nudge after 2s
  useEffect(() => {
    const t = setTimeout(() => setNudgeState("card"), 4500);
    return () => clearTimeout(t);
  }, []);

  // Cart helpers
  function changeQty(idx, delta) {
    setItems((prev) =>
      prev
        .map((it, i) => i === idx ? { ...it, qty: Math.max(0, it.qty + delta) } : it)
        .filter((it) => it.qty > 0)
    );
  }

  function recQtyInCart(name) {
    const found = items.find((i) => i.name === name);
    return found ? found.qty : 0;
  }

  function addToCart(product) {
    sheetAddRef.current = true;
    setAddedFromSheet(true);
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.name === product.name);
      if (idx >= 0) return prev.map((it, i) => i === idx ? { ...it, qty: it.qty + 1 } : it);
      return [...prev, { emoji: "📦", name: product.name, weight: product.weight, price: product.price, qty: 1 }];
    });
  }

  function removeFromCart(product) {
    sheetAddRef.current = true;
    setItems((prev) =>
      prev
        .map((it) => it.name === product.name ? { ...it, qty: it.qty - 1 } : it)
        .filter((it) => it.qty > 0)
    );
  }

  function addRecToCart(rec) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.name === rec.name);
      if (idx >= 0) return prev.map((it, i) => i === idx ? { ...it, qty: it.qty + 1 } : it);
      return [...prev, { emoji: "📦", name: rec.name, weight: rec.weight, price: rec.price, qty: 1 }];
    });
  }

  function removeRecFromCart(rec) {
    setItems((prev) =>
      prev
        .map((it) => it.name === rec.name ? { ...it, qty: it.qty - 1 } : it)
        .filter((it) => it.qty > 0)
    );
  }

  // Nudge actions
  function openSheet() {
    setSelectedBrand(null);
    setNudgeState("sheet");

    // If any product from the last analysis was added to cart, the basket has evolved.
    // Reset and refire so the user sees fresh suggestions for remaining categories.
    if (analysisResult) {
      const allAnalyzedProducts = [
        ...(analysisResult.recs || []),
        ...(analysisResult.brandRecs || []).flatMap((b) => b.products || []),
      ];
      const basketWasUpdated = allAnalyzedProducts.some((p) => recQtyInCart(p.name) > 0);
      if (basketWasUpdated) {
        setAnalysisReady(false);
        setAnalysisResult(null);
        sheetAddRef.current = false; // allow refire
        runAnalysis(items);
      }
    }
  }
  function dismissNudge() { setNudgeState("dewdrop"); }

  function closeSheet() {
    const hadAdd = addedFromSheet;
    sheetAddRef.current = false;
    if (hadAdd) {
      setNudgeState("thankyou");
      setTimeout(() => {
        setNudgeState("dewdrop");
      }, 1800);
    } else {
      setNudgeState("dewdrop");
    }
  }

  function openDewdrop() { setNudgeState("card"); }

  // Sheet products
  function getSheetProducts() {
    if (!analysisReady || !analysisResult) return null; // null = loading, show nothing
    if (selectedBrand) {
      const brand = (analysisResult.brandRecs || []).find((b) => b.brandName === selectedBrand);
      if (brand?.products?.length) return brand.products;
    }
    return analysisResult.recs || null;
  }

  // Dew drop drag handlers
  function onDewPointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const phoneEl = dewRef.current?.closest(".screen");
    const screenH = phoneEl?.getBoundingClientRect().height || 844;
    dragRef.current = {
      dragging: true,
      startY: e.clientY,
      startDewY: dewY ?? screenH / 2,
      screenH,
    };
  }

  function onDewPointerMove(e) {
    if (!dragRef.current.dragging) return;
    const { startY, startDewY, screenH } = dragRef.current;
    const delta = e.clientY - startY;
    const newY = Math.max(60, Math.min(screenH - 60, startDewY + delta));
    setDewY(newY);
  }

  function onDewPointerUp(e) {
    if (!dragRef.current.dragging) return;
    const totalDelta = Math.abs(e.clientY - dragRef.current.startY);
    dragRef.current.dragging = false;
    if (totalDelta < 6) openDewdrop(); // treat as tap
  }

  // Bills
  const itemsTotal  = items.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = itemsTotal >= 199 ? 16 : 30;
  const grandTotal  = itemsTotal + 2 + deliveryFee + tipAmt;

  const sheetProducts = getSheetProducts();
  const [showRatingCard, setShowRatingCard] = useState(false);

  // Show rating card after thankyou resolves
  useEffect(() => {
    if (nudgeState === "dewdrop" && addedFromSheet) {
      setShowRatingCard(true);
    }
  }, [nudgeState]); // eslint-disable-line

  if (!basket) return null;

  const dewdropVisible = nudgeState === "dewdrop";

  return (
    <>
      <Head>
        <title>Checkout — Blinkit</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={BLINKIT_FAVICON} />
      </Head>
    <div className="page-wrapper">
      <div className="phone">
        <div className="screen">

          {/* Status bar */}
          <div className="status">
            <span className="stime">9:41</span>
            <div className="di"><div className="di-s" /><div className="di-c" /></div>
            <div className="icons">
              <div className="bars">
                <div className="bar" style={{ height: 4 }} />
                <div className="bar" style={{ height: 6 }} />
                <div className="bar" style={{ height: 9 }} />
                <div className="bar" style={{ height: 12 }} />
              </div>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <circle cx="8" cy="10.5" r="1.4" fill="#1A1A1A"/>
                <path d="M4.8 7.5a4.5 4.5 0 016.4 0" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M2 4.8a8.5 8.5 0 0112 0" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <div className="bat-w">
                <div className="bat"><div className="bat-f" /></div>
                <div className="bat-t" />
              </div>
            </div>
          </div>

          {/* Nav */}
          <div className="nav">
            <button className="nav-back">‹</button>
            <span className="nav-title">Checkout</span>
            <button className="nav-share">🛒 Share</button>
          </div>

          {/* Scrollable content */}
          <div className="scroll">

            {/* Cart items */}
            <div className="card">
              <div className="del-banner">
                <div className="del-icon">⏱</div>
                <div>
                  <div className="del-time">{basket.delivery}</div>
                  <div className="del-sub">Shipment of {items.length} item{items.length !== 1 ? "s" : ""}</div>
                </div>
              </div>
              {items.map((it, idx) => (
                <div className="ci" key={it.name}>
                  <div className="ci-img">{it.emoji}</div>
                  <div className="ci-info">
                    <div className="ci-name">{it.name}</div>
                    <div className="ci-wt">{it.weight}</div>
                    <button className="ci-wish">Move to wishlist</button>
                  </div>
                  <div className="ci-right">
                    <div className="qty">
                      <button className="qty-btn" onClick={() => changeQty(idx, -1)}>−</button>
                      <span className="qty-n">{it.qty}</span>
                      <button className="qty-btn" onClick={() => changeQty(idx, 1)}>+</button>
                    </div>
                    <div className="ci-price">₹{it.price * it.qty}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* You might also like */}
            <div className="recs">
              <div className="recs-h">
                <span className="recs-title">You might also like</span>
              </div>
              <div className="recs-scroll">
                {recs.map((p, idx) => {
                  const qty = recQtyInCart(p.name);
                  const liked = !!likedRecs[idx];
                  return (
                    <div className="rc" key={idx}>
                      <div className="rc-img-area">
                        <button
                          className="rc-heart-btn"
                          onClick={() => setLikedRecs((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        >
                          <span style={{ color: liked ? "#E53935" : "#CCC", fontSize: 15 }}>
                            {liked ? "♥" : "♡"}
                          </span>
                        </button>
                        <div className="rc-img-wrap">
                          <ProductImg imageQuery={p.imageQuery} category={p.category} size={72} alt={p.name} />
                        </div>
                        <div className="rc-img-bottom">
                          {qty === 0 ? (
                            <button className="rc-add" onClick={() => addRecToCart(p)}>ADD</button>
                          ) : (
                            <div className="rc-qty-stepper">
                              <button className="rc-qty-btn" onClick={() => removeRecFromCart(p)}>−</button>
                              <span className="rc-qty-n">{qty}</span>
                              <button className="rc-qty-btn" onClick={() => addRecToCart(p)}>+</button>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="rc-body">
                        <div className="rc-price">₹{p.price}</div>
                        <div className="rc-name">{p.name}</div>
                        <div className="rc-wt-text">{p.weight}</div>
                        {p.discount && <div className="rc-discount-badge">{p.discount}</div>}
                        <div>
                          <span className="rc-stars">{stars(p.rating)}</span>
                          <span className="rc-reviews"> {p.reviews}</span>
                        </div>
                        <button className="rc-more">See more like this ▶</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* See all */}
            <div className="see-all">
              <span style={{ fontSize: 20 }}>🛍</span>
              <span className="see-all-t">See all products ▶</span>
            </div>

            {/* Bill */}
            <div className="bill">
              <div className="bill-title">Bill details</div>
              <div className="bill-row">
                <div className="bill-label"><span className="bill-icon">📋</span> Items total</div>
                <div className="bill-amt">₹{itemsTotal}</div>
              </div>
              <div className="bill-row">
                <div className="bill-label"><span className="bill-icon">🛍</span> <span style={{ textDecoration: "underline", textDecorationStyle: "dashed" }}>Handling charge</span></div>
                <div className="bill-amt">₹2</div>
              </div>
              <div className="bill-row">
                <div className="bill-label"><span className="bill-icon">🚴</span> <span style={{ textDecoration: "underline", textDecorationStyle: "dashed" }}>Delivery charge</span></div>
                <div className="bill-amt">₹{deliveryFee}</div>
              </div>
              {itemsTotal < 199 && (
                <div className="bill-sub">Pay only ₹16 as delivery fee by shopping above ₹199</div>
              )}
              {tipAmt > 0 && (
                <div className="bill-row">
                  <div className="bill-label"><span className="bill-icon">💚</span> Tip</div>
                  <div className="bill-amt">₹{tipAmt}</div>
                </div>
              )}
              <div className="bill-total">
                <span className="bill-total-l">Grand total</span>
                <span className="bill-total-a">₹{grandTotal}</span>
              </div>
            </div>

            {/* GSTIN */}
            <div className="gstin">
              <div className="gstin-icon">🏷</div>
              <div>
                <div className="gstin-title">Add GSTIN</div>
                <div className="gstin-sub">Claim GST input credit up to 28% on your order</div>
              </div>
              <span className="gstin-arrow">›</span>
            </div>

            {/* Tip */}
            <div className="tip">
              <div className="tip-h">
                <div className="tip-text">
                  <div className="tip-heading">Tip your delivery partner</div>
                  <div className="tip-sub">Your kindness means a lot! 100% of your tip goes directly to your delivery partner.</div>
                </div>
                <div className="tip-e">🚴</div>
              </div>
              <div className="tip-opts">
                {[20, 30, 50].map((amt) => (
                  <button key={amt} className={`tip-btn${tipAmt === amt ? " sel" : ""}`} onClick={() => setTipAmt(tipAmt === amt ? 0 : amt)}>
                    {amt === 20 ? "😆" : amt === 30 ? "🤩" : "😍"}<br />₹{amt}
                  </button>
                ))}
                <button className="tip-btn">🤝<br />Custom</button>
              </div>
            </div>

            {/* Gift */}
            <div className="gift">
              <span className="gift-icon">🎁</span>
              <div>
                <div className="gift-title">Gift Packaging</div>
                <div className="gift-sub">Get your items in a special gift bag for just ₹30</div>
              </div>
              <button className="gift-sel">Select</button>
            </div>

            {/* Cancel policy */}
            <div className="cancel">
              <div className="cancel-title">Cancellation Policy</div>
              <div className="cancel-text">Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.</div>
            </div>

            {/* Rating card */}
            {showRatingCard && (
              <div className="rating-card">
                <div className="rating-top">
                  <div className="rating-icon">👍</div>
                  <div className="rating-body">
                    <div className="rating-title">Do you like our services?</div>
                    <div className="rating-sub">Rate us on the App Store if you are enjoying our service. You can rate again if you have already rated us.</div>
                  </div>
                </div>
                <div className="rating-actions">
                  <button className="rating-later" onClick={() => setShowRatingCard(false)}>Maybe later</button>
                  <button className="rating-rate" onClick={() => setShowRatingCard(false)}>Rate Blinkit</button>
                </div>
              </div>
            )}

            <div style={{ height: 10 }} />
          </div>

          {/* Bottom CTA bar: real Blinkit layout */}
          <div className="bottom-bar">
            <div className="bottom-address">
              <span className="bottom-addr-icon">🏠</span>
              <div className="bottom-addr-text">
                <span className="bottom-addr-label">Delivering to <strong>Home</strong></span>
                <span className="bottom-addr-sub">24, Sector 51, Gurugram</span>
              </div>
              <button className="bottom-addr-change">Change</button>
            </div>
            <div className="bottom-pay-row">
              <div className="bottom-pay-left">
                <span className="bottom-pay-label">PAY USING</span>
                <div className="bottom-pay-method">
                  <span className="bottom-gpay-icon">G</span>
                  <span className="bottom-pay-name">Google Pay UPI</span>
                </div>
              </div>
              <button
                className="bottom-place-btn"
                onClick={() => router.push("/order-success")}
              >
                <div>
                  <div className="bottom-total">₹{grandTotal}</div>
                  <div className="bottom-total-label">TOTAL</div>
                </div>
                <span className="bottom-place-text">Place Order ▶</span>
              </button>
            </div>
          </div>

          <div className="home"><div className="home-bar" /></div>

          {/* NUDGE OVERLAY LAYER */}

          {nudgeState === "card" && (
            <div className="nudge-overlay" onClick={dismissNudge}>
              <div className="nudge-card" onClick={(e) => { e.stopPropagation(); openSheet(); }}>
                <div className="nudge-sparkle-icon">✦</div>
                <div className="nudge-headline">Your basket isn't complete.</div>
                <div className="nudge-sub">See what you're missing before checkout.</div>
                <div className="nudge-tap-hint">Tap anywhere to discover</div>
              </div>
              <button
                className="nudge-dismiss-btn"
                onClick={(e) => { e.stopPropagation(); dismissNudge(); }}
              >
                ✕
              </button>
            </div>
          )}

          {nudgeState === "sheet" && (
            <div className="sheet-overlay" onClick={closeSheet}>
              <div className="sheet" onClick={(e) => e.stopPropagation()}>
                <div className="sheet-handle" />
                <button className="sheet-close" onClick={closeSheet}>✕</button>

                <div className="sheet-header">
                  <span className="sheet-title">Smart Basket Picks</span>
                  <span className="sheet-badge">AI</span>
                </div>

                {!analysisReady && (
                  <div className="sheet-loader">
                    <div className="sheet-loader-dots">
                      <div className="dot" /><div className="dot" /><div className="dot" />
                    </div>
                    <span className="sheet-loader-text">Finding what you need...</span>
                  </div>
                )}

                <div className="sheet-products">
                  {sheetProducts && sheetProducts.map((p, idx) => {
                    const qty = recQtyInCart(p.name);
                    const liked = !!sheetLiked[idx];
                    return (
                      <div className="sp" key={`${p.name}-${idx}`}>
                        <div className="sp-img">
                          <ProductImg imageQuery={p.imageQuery} category={p.category} size={64} alt={p.name} />
                          <button
                            className="sp-heart-btn"
                            onClick={() => setSheetLiked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                          >
                            <span style={{ color: liked ? "#E53935" : "#CCC", fontSize: 13 }}>
                              {liked ? "♥" : "♡"}
                            </span>
                          </button>
                        </div>
                        <div className="sp-info">
                          <div className="sp-cat">{p.category}</div>
                          <div className="sp-name">{p.name}</div>
                          <div className="sp-wt">{p.weight}</div>
                          {p.social_proof && <div className="sp-proof">👥 {p.social_proof}</div>}
                          {p.reason && <div className="sp-reason">{p.reason}</div>}
                          <div>
                            <span className="sp-stars">{stars(p.rating)}</span>
                            <span className="sp-reviews"> ({p.reviews})</span>
                          </div>
                        </div>
                        <div className="sp-right">
                          {p.discount && <div className="sp-discount">{p.discount}</div>}
                          <div className="sp-price">₹{p.price}</div>
                          {qty === 0 ? (
                            <button className="sp-add" onClick={() => addToCart(p)}>ADD</button>
                          ) : (
                            <div className="sp-stepper">
                              <button className="sp-step-btn" onClick={() => removeFromCart(p)}>−</button>
                              <span className="sp-step-n">{qty}</span>
                              <button className="sp-step-btn" onClick={() => addToCart(p)}>+</button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Brand filter */}
                {analysisReady && analysisResult?.brandRecs?.length > 0 && (
                  <div className="brand-section">
                    <div className="brand-label">Shop by brand</div>
                    <div className="brand-chips">
                      {analysisResult.brandRecs.map((brand) => (
                        <button
                          key={brand.brandName}
                          className={`brand-chip${selectedBrand === brand.brandName ? " active" : ""}`}
                          onClick={() => setSelectedBrand(selectedBrand === brand.brandName ? null : brand.brandName)}
                        >
                          <BrandLogo brandName={brand.brandName} size={30} />
                          <span className="brand-chip-name">{brand.brandName}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {nudgeState === "thankyou" && (
            <div className="thankyou-overlay">
              <div className="thankyou-card">
                <div className="thankyou-tick">✓</div>
                <div className="thankyou-title">Thank you!</div>
                <div className="thankyou-sub">Added to your basket.</div>
              </div>
            </div>
          )}

          {dewdropVisible && (
            <div
              ref={dewRef}
              className="dewdrop"
              style={dewY !== null ? { top: dewY, transform: "translateY(-50%)" } : {}}
              onPointerDown={onDewPointerDown}
              onPointerMove={onDewPointerMove}
              onPointerUp={onDewPointerUp}
            >
              <span className="dewdrop-icon">✦</span>
            </div>
          )}

        </div>
      </div>
    </div>
    </>
  );
}