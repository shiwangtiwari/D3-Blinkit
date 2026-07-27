export const BASKETS = [
  // 1. Basic Grocery
  {
    delivery: "Delivery in 8 minutes",
    items: [
      { emoji: "🥛", name: "Amul Taaza Toned Milk",        weight: "1 L",    price: 28,  qty: 2 },
      { emoji: "🍞", name: "Britannia Whole Wheat Bread",   weight: "400 g",  price: 40,  qty: 1 },
      { emoji: "🧈", name: "Amul Butter Salted",            weight: "100 g",  price: 55,  qty: 1 },
      { emoji: "🥚", name: "Farm Fresh White Eggs",         weight: "6 pcs",  price: 54,  qty: 1 },
      { emoji: "🥛", name: "Mother Dairy Fresh Curd",       weight: "400 g",  price: 42,  qty: 1 },
    ],
  },
  // 2. Student / Bachelor
  {
    delivery: "Delivery in 9 minutes",
    items: [
      { emoji: "🍜", name: "Maggi 2-Minute Noodles",        weight: "70 g",   price: 14,  qty: 4 },
      { emoji: "🍞", name: "Modern White Sandwich Bread",   weight: "400 g",  price: 38,  qty: 1 },
      { emoji: "🥜", name: "Sundrop Peanut Butter Crunchy", weight: "200 g",  price: 130, qty: 1 },
      { emoji: "🌽", name: "Lay's Magic Masala Chips",      weight: "48 g",   price: 20,  qty: 3 },
      { emoji: "🥤", name: "Thums Up Soft Drink",           weight: "750 ml", price: 40,  qty: 2 },
    ],
  },
  // 3. Healthy Lifestyle
  {
    delivery: "Delivery in 11 minutes",
    items: [
      { emoji: "🌾", name: "Quaker Oats",                   weight: "500 g",  price: 99,  qty: 1 },
      { emoji: "🥛", name: "Epigamia Greek Yogurt Plain",   weight: "200 g",  price: 65,  qty: 2 },
      { emoji: "🫘", name: "Sorich Organics Chia Seeds",    weight: "200 g",  price: 199, qty: 1 },
      { emoji: "🥑", name: "Del Monte Sweet Corn Kernels",  weight: "400 g",  price: 89,  qty: 1 },
    ],
  },
  // 4. Family Weekly Shopping
  {
    delivery: "Delivery in 10 minutes",
    items: [
      { emoji: "🍚", name: "India Gate Basmati Rice Classic",weight: "1 kg",  price: 135, qty: 2 },
      { emoji: "🫘", name: "Toor Dal",                      weight: "500 g",  price: 70,  qty: 1 },
      { emoji: "🫙", name: "Fortune Sunflower Refined Oil", weight: "1 L",    price: 145, qty: 1 },
      { emoji: "🧂", name: "Tata Salt",                     weight: "1 kg",   price: 24,  qty: 2 },
      { emoji: "☕", name: "Tata Tea Gold",                  weight: "250 g",  price: 110, qty: 1 },
      { emoji: "🥛", name: "Amul Taaza Toned Milk",         weight: "1 L",    price: 28,  qty: 3 },
    ],
  },
  // 5. Office Snacks
  {
    delivery: "Delivery in 7 minutes",
    items: [
      { emoji: "☕", name: "Nescafe Classic Instant Coffee", weight: "50 g",   price: 120, qty: 2 },
      { emoji: "🍘", name: "Hide and Seek Choco Chip Cookies",weight: "100 g", price: 30,  qty: 2 },
      { emoji: "🌽", name: "Kurkure Masala Munch",           weight: "75 g",   price: 20,  qty: 3 },
      { emoji: "🍫", name: "Cadbury Dairy Milk Silk",        weight: "60 g",   price: 75,  qty: 2 },
    ],
  },
  // 6. Cleaning Supplies
  {
    delivery: "Delivery in 12 minutes",
    items: [
      { emoji: "🧹", name: "Lizol Disinfectant Floor Cleaner", weight: "500 ml", price: 119, qty: 1 },
      { emoji: "🫧", name: "Vim Dishwash Liquid Lemon",        weight: "500 ml", price: 89,  qty: 1 },
      { emoji: "🪣", name: "Harpic Power Plus Toilet Cleaner", weight: "500 ml", price: 75,  qty: 1 },
      { emoji: "🧽", name: "Scotch-Brite Scrub Pad",           weight: "3 pcs",  price: 45,  qty: 2 },
    ],
  },
  // 7. Personal Care
  {
    delivery: "Delivery in 9 minutes",
    items: [
      { emoji: "🧴", name: "Dove Intense Repair Shampoo",    weight: "180 ml", price: 179, qty: 1 },
      { emoji: "🧖", name: "Himalaya Purifying Neem Face Wash",weight: "150 ml",price: 99,  qty: 1 },
      { emoji: "🪥", name: "Colgate Strong Teeth Toothpaste",weight: "200 g",  price: 79,  qty: 2 },
      { emoji: "🧼", name: "Dettol Original Soap",           weight: "75 g",   price: 45,  qty: 3 },
    ],
  },
  // 8. Pet Owner
  {
    delivery: "Delivery in 8 minutes",
    items: [
      { emoji: "🐕", name: "Pedigree Adult Dog Food Chicken",weight: "400 g",  price: 149, qty: 2 },
      { emoji: "🦴", name: "Drools Dog Treat Chicken",       weight: "100 g",  price: 120, qty: 1 },
      { emoji: "🧴", name: "Wahl Pet Shampoo",               weight: "200 ml", price: 299, qty: 1 },
    ],
  },
  // 9. Baby Essentials
  {
    delivery: "Delivery in 8 minutes",
    items: [
      { emoji: "👶", name: "Pampers Active Baby Diapers",    weight: "20 pcs", price: 360, qty: 1 },
      { emoji: "🧻", name: "Pampers Baby Wipes Gentle",      weight: "72 pcs", price: 199, qty: 2 },
      { emoji: "🧴", name: "Mamaearth Baby Lotion",          weight: "200 ml", price: 249, qty: 1 },
      { emoji: "🛁", name: "Johnson Baby Shampoo",           weight: "200 ml", price: 175, qty: 1 },
    ],
  },
  // 10. Party Basket
  {
    delivery: "Delivery in 10 minutes",
    items: [
      { emoji: "🥤", name: "Pepsi Cola",                     weight: "750 ml", price: 40,  qty: 4 },
      { emoji: "🌽", name: "Lay's American Style Cream Onion",weight: "48 g",  price: 20,  qty: 6 },
      { emoji: "🍫", name: "Cadbury Dairy Milk",             weight: "100 g",  price: 55,  qty: 3 },
    ],
  },
  // 11. Fitness Enthusiast
  {
    delivery: "Delivery in 9 minutes",
    items: [
      { emoji: "💪", name: "Optimum Nutrition Whey Protein", weight: "454 g",  price: 2799,qty: 1 },
      { emoji: "🥜", name: "Sundrop Peanut Butter Crunchy",  weight: "200 g",  price: 130, qty: 2 },
      { emoji: "🌾", name: "Quaker Oats",                    weight: "500 g",  price: 99,  qty: 1 },
      { emoji: "🥚", name: "Farm Fresh White Eggs",          weight: "12 pcs", price: 108, qty: 1 },
    ],
  },
  // 12. Coffee Lover
  {
    delivery: "Delivery in 7 minutes",
    items: [
      { emoji: "☕", name: "Nescafe Classic Instant Coffee", weight: "200 g",  price: 420, qty: 1 },
      { emoji: "🥛", name: "Amul Taaza Toned Milk",         weight: "1 L",    price: 28,  qty: 2 },
      { emoji: "🍬", name: "Tata Sugarfree Mini",           weight: "100 g",  price: 55,  qty: 1 },
      { emoji: "🍘", name: "Britannia Good Day Butter Cookies",weight:"100 g", price: 30,  qty: 2 },
    ],
  },
  // 13. Cooking Enthusiast
  {
    delivery: "Delivery in 11 minutes",
    items: [
      { emoji: "🫙", name: "DiSano Extra Virgin Olive Oil",  weight: "250 ml", price: 375, qty: 1 },
      { emoji: "🍝", name: "Borges Penne Pasta",             weight: "500 g",  price: 145, qty: 2 },
      { emoji: "🧀", name: "Amul Processed Cheese Slices",  weight: "200 g",  price: 99,  qty: 1 },
      { emoji: "🧄", name: "Weikfield Tomato Puree",         weight: "200 g",  price: 40,  qty: 2 },
    ],
  },
  // 14. Festival Shopping
  {
    delivery: "Delivery in 10 minutes",
    items: [
      { emoji: "🧈", name: "Amul Pure Ghee",                 weight: "500 ml", price: 325, qty: 1 },
      { emoji: "🥜", name: "Happilo Premium Dry Fruits Mix", weight: "200 g",  price: 299, qty: 1 },
      { emoji: "🍬", name: "Haldiram's Soan Papdi",          weight: "250 g",  price: 120, qty: 2 },
    ],
  },
  // 15. Junk Food Only
  {
    delivery: "Delivery in 8 minutes",
    items: [
      { emoji: "🌽", name: "Lay's Magic Masala Chips",       weight: "48 g",   price: 20,  qty: 4 },
      { emoji: "🥤", name: "Coca-Cola",                      weight: "750 ml", price: 40,  qty: 2 },
      { emoji: "🍫", name: "Cadbury Dairy Milk Silk",        weight: "60 g",   price: 75,  qty: 2 },
      { emoji: "🍜", name: "Maggi 2-Minute Noodles",         weight: "70 g",   price: 14,  qty: 3 },
    ],
  },
];

export const DEFAULT_RECS = [
  {
    name: "Everest Tikhalal Chilli Powder",
    weight: "100 g",
    category: "Spices",
    rating: 4.4,
    reviews: "32,104",
    price: 62,
    discount: null,
    social_proof: "",
    reason: "",
    imageQuery: "chilli powder spice bottle",
  },
  {
    name: "Saffola Active Blended Edible Oil",
    weight: "1 L",
    category: "Edible Oils",
    rating: 4.5,
    reviews: "18,239",
    price: 145,
    discount: "5% off",
    social_proof: "",
    reason: "",
    imageQuery: "saffola cooking oil bottle",
  },
  {
    name: "Lizol Disinfectant Surface Cleaner",
    weight: "500 ml",
    category: "Cleaners",
    rating: 4.6,
    reviews: "41,882",
    price: 119,
    discount: null,
    social_proof: "",
    reason: "",
    imageQuery: "floor cleaner bottle lizol",
  },
];
