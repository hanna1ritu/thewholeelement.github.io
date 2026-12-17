/* =====================================================================
   THE WHOLE ELEMENT — WEEKLY UPDATE FILE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit each week.
   Change the text between the quote marks, save, commit to GitHub, done.

   RULES (so nothing breaks):
   • Keep every quote mark " and every comma , exactly where they are.
   • To add a dish: copy one whole { ... }, block, paste it after the last
     one, and change the words.
   • To remove a dish: delete its whole { ... }, block.
   • Prices are plain numbers (e.g. 16 or 16.5) — the $ is added for you.
   • "plants" = every different vegetable, herb, spice, legume, grain, nut
     or seed in the dish. The site counts the unique ones across the whole
     menu and shows your progress towards 32 automatically.
   • Set "soldOut": true when a dish has sold out.
   ===================================================================== */

/* ---------- 1. YOUR CONTACT DETAILS (used across the whole site) ---------- */
window.SITE = {
  email: "hello@yourdomain.com",        // where enquiries are sent
  phone: "+61 000 000 000",             // leave "" to hide
  location: "Sydney, Australia",
  instagram: "https://instagram.com/yourhandle",   // leave "" to hide
  plantGoal: 32                          // weekly plant-variety target
};

/* ---------- 2. THIS WEEK'S MENU ---------- */
window.MENU = {
  weekLabel: "Week of 22 December",                  // shown as the page heading tag
  orderBy: "Thursday 6pm",                           // order cut-off
  cookDay: "Saturday",                               // day you cook
  delivery: "Sunday pick-up or local delivery",      // how customers receive it
  intro: "Slow-cooked, broth-built and made to reheat beautifully all week. Every dish starts with our house-made bone broth.",

  /* category must be one of:  "Stews & Curries" | "Grains & Bowls" | "Soups & Broths" | "Sides"  */
  dishes: [
    {
      name: "Slow-Braised Chicken & Lemongrass Curry",
      category: "Stews & Curries",
      base: "Chicken bone broth",
      cuisine: "Thai-inspired",
      description: "Tender chicken thigh in a fragrant coconut and lemongrass broth with sweet potato and baby spinach. Warming, silky and rich in collagen.",
      plants: ["lemongrass", "galangal", "garlic", "sweet potato", "baby spinach", "coriander", "kaffir lime leaf", "chilli", "turmeric"],
      tags: ["Gluten-free", "Dairy-free"],
      price: 18,
      soldOut: false
    },
    {
      name: "Fish Bone Broth Miso Stew",
      category: "Stews & Curries",
      base: "Fish bone broth",
      cuisine: "Japanese-inspired",
      description: "Delicate fish bone broth with white miso, silken tofu, wakame and seasonal greens. Light, savoury and deeply comforting.",
      plants: ["miso", "tofu", "wakame", "bok choy", "spring onion", "ginger", "shiitake mushroom", "daikon"],
      tags: ["Dairy-free"],
      price: 17,
      soldOut: false
    },
    {
      name: "Moroccan Lamb & Chickpea Tagine",
      category: "Stews & Curries",
      base: "Chicken bone broth",
      cuisine: "Moroccan",
      description: "Slow-cooked lamb with chickpeas, apricot, cumin and preserved lemon, finished with fresh mint. Even better on day three.",
      plants: ["chickpea", "apricot", "cumin", "preserved lemon", "mint", "carrot", "onion", "cinnamon", "paprika"],
      tags: ["Gluten-free", "Dairy-free"],
      price: 20,
      soldOut: false
    },
    {
      name: "Broth-Cooked Herb & Pea Pilaf",
      category: "Grains & Bowls",
      base: "Chicken bone broth",
      cuisine: "Middle Eastern",
      description: "Brown rice and freekeh simmered in bone broth with peas, dill, parsley and toasted almonds. A protein-rich base for any stew.",
      plants: ["brown rice", "freekeh", "peas", "dill", "parsley", "almonds", "cardamom"],
      tags: ["Dairy-free"],
      price: 12,
      soldOut: false
    },
    {
      name: "Collagen Congee with Ginger & Greens",
      category: "Grains & Bowls",
      base: "Fish bone broth",
      cuisine: "Chinese-inspired",
      description: "Creamy rice porridge cooked low and slow in fish bone broth, topped with ginger, sesame and wilted greens. Pure comfort.",
      plants: ["jasmine rice", "ginger", "sesame seeds", "choy sum", "spring onion", "white pepper"],
      tags: ["Gluten-free", "Dairy-free"],
      price: 14,
      soldOut: false
    },
    {
      name: "Whole-Veg Lentil & Kale Dal",
      category: "Stews & Curries",
      base: "Vegetable broth (vegan)",
      cuisine: "Indian-inspired",
      description: "Red lentils and kale simmered with turmeric, cumin and tomato. Vegan, high in protein and fibre. Made with a plant-based broth.",
      plants: ["red lentils", "kale", "tomato", "turmeric", "cumin", "coriander seed", "fenugreek", "curry leaf", "garlic"],
      tags: ["Vegan", "Gluten-free"],
      price: 15,
      soldOut: false
    },
    {
      name: "Golden Chicken Bone Broth (500ml)",
      category: "Soups & Broths",
      base: "Chicken bone broth",
      cuisine: "House staple",
      description: "Our house-made broth, slow-simmered with aromatics. Sip it, cook with it or freeze it. Heats in two minutes.",
      plants: ["onion", "celery", "carrot", "bay leaf", "black peppercorn", "parsley stalk"],
      tags: ["Gluten-free", "Dairy-free"],
      price: 9,
      soldOut: false
    },
    {
      name: "Charred Broccoli & Seed Crunch",
      category: "Sides",
      base: "None (plant-based)",
      cuisine: "Side",
      description: "Roasted broccoli with lemon, pumpkin seeds and sunflower seeds. Add it to any bowl for extra fibre and crunch.",
      plants: ["broccoli", "lemon", "pumpkin seeds", "sunflower seeds", "chilli flakes"],
      tags: ["Vegan", "Gluten-free"],
      price: 8,
      soldOut: false
    }
  ],

  /* ---------- 3. SAUCES (broth-based) — update stock and flavours as you like ---------- */
  sauces: [
    {
      name: "Rich Bone Broth Gravy",
      description: "A glossy, deeply savoury gravy built from reduced chicken bone broth. Stir through roasts, mash or grain bowls.",
      size: "300ml jar",
      price: 12,
      tags: ["Chicken broth", "Gluten-free"],
      soldOut: false
    },
    {
      name: "Lemongrass & Ginger Simmer Sauce",
      description: "Bright, aromatic and ready to pour. Add protein and veg for a curry in ten minutes.",
      size: "350ml jar",
      price: 13,
      tags: ["Chicken broth", "Dairy-free"],
      soldOut: false
    },
    {
      name: "Miso Fish Broth Glaze",
      description: "Umami-packed glaze from fish bone broth and white miso. Brilliant on roasted veg, tofu or fish.",
      size: "250ml jar",
      price: 12,
      tags: ["Fish broth", "Dairy-free"],
      soldOut: false
    },
    {
      name: "Tomato, Herb & Bone Broth Passata",
      description: "Slow-cooked tomatoes with garden herbs in a bone broth base. Pasta, shakshuka or braises.",
      size: "400ml jar",
      price: 11,
      tags: ["Chicken broth", "Gluten-free"],
      soldOut: false
    }
  ]
};
