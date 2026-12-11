/* MK Sushi Bar — menu data
   Transcribed from the Antipolo branch menu boards (Dec 2026).
   Edit prices here; the menu section renders from this file.
   tag: "best" = Best seller, "new" = New, "spicy" = Spicy */
window.MK_MENU = [
  { id: "uramaki", name: "Special Uramaki", jp: "裏巻き", note: "Bold flavors. Crazy good. 4 pieces unless stated.", items: [
    { n: "Crunchy Crazy", d: "Crab · add Salmon +₱79 · add Tuna +₱59", p: "199", tag: "best" },
    { n: "4s California Maki", d: "Classic California or California Expo (spicy mango)", p: "199" },
    { n: "4s Crazy California", d: "Fully loaded crab", p: "259" },
    { n: "4s Tobico Crazy", d: "Tobico crazy crab or tobico crazy mango", p: "229" },
    { n: "4s Siena", d: "Crab, mango, fresh salmon with caramel sauce", p: "259" },
    { n: "4s New Moon", d: "Mango, crab stick, cream cheese", p: "199", tag: "new" },
    { n: "4s Zaga", d: "Fresh salmon, avocado, crab", p: "299" },
    { n: "4s Mango Stripes", d: "Crazy crab, cream cheese, mango", p: "199" },
    { n: "4s Tobico Salmon", d: "Fresh salmon, cream cheese, avocado, fish roe", p: "249", tag: "best" },
    { n: "4s Century Roll", d: "Tuna, Jap mayo, crab, fish roe, cucumber", p: "199" },
    { n: "4s Mangolia", d: "Avocado, crab stick, Jap mayo, fish roe", p: "199" },
    { n: "4s Yellow Taste", d: "Creamy crab, mango, cream cheese", p: "199" },
    { n: "4s Special Mango Crab", d: "Crunchy crabby mango", p: "199" }
  ]},
  { id: "dragon", name: "Futomaki & Dragon Rolls", jp: "太巻き", note: "Burrito-size futomaki (6s) and tempura dragon rolls (9s).", items: [
    { n: "Texas Futo 6s", d: "Fresh salmon, crab, avocado, fish roe", p: "399" },
    { n: "Crispy Crab Futo 6s", d: "Crazy crab, cream cheese and cheese sauce", p: "399" },
    { n: "Mango Kani Dragon 9s", d: "Tempura roll, mango, kani", p: "449" },
    { n: "Red Dragon 9s", d: "Tempura dragon roll", p: "549" },
    { n: "Unagi Dragon 9s", d: "Eel dragon roll", p: "739" }
  ]},
  { id: "lite", name: "Lite Series", jp: "ライト", note: "Rice-free maki rolls wrapped in bold nori.", items: [
    { n: "Aka Lite", d: "Creamy crab, fresh mango, fresh salmon wrap", p: "499" },
    { n: "Tako Lite", d: "Creamy crab, fresh avocado, fresh salmon, black fish roe", p: "539" },
    { n: "Spicy Mitsue Lite", d: "Spicy salmon, creamy crab, fresh mango", p: "549" },
    { n: "Green Belt Lite", d: "Fresh salmon, creamy crab, avocado, black fish roe", p: "659" }
  ]},
  { id: "aburi", name: "Aburi & Nigiri", jp: "炙り", note: "Flame-seared to order. Also available in tuna.", items: [
    { n: "Salmon / Tuna Sushi Aburi", d: "Flame-seared salmon or tuna, creamy nigiri", p: "429" },
    { n: "Volcano Salmon Aburi", d: "Grilled salmon with spicy volcano sauce", p: "299", tag: "best" },
    { n: "Salmon Belt Aburi", d: "Smoky salmon, creamy crab, rich aburi flavor", p: "299" },
    { n: "Eel Sushi Aburi", d: "Flame-seared eel, Jap mayo, teriyaki, fish roe", p: "595" },
    { n: "Crab Sushi Aburi", d: "Crab stick", p: "249" },
    { n: "Shrimp Sushi Aburi", d: "Flame-seared boiled shrimp", p: "249" },
    { n: "Salmon / Tuna Sushi", d: "Fresh nigiri, rich in Omega-3", p: "435", tag: "best" },
    { n: "4s Temari Sushi", d: "Salmon, tuna, crab and tropical fruit", p: "219" },
    { n: "Crab Sushi", d: "Nigiri", p: "199" },
    { n: "Tamago Sushi", d: "Japanese omelette and sushi rice", p: "149" }
  ]},
  { id: "sashimi", name: "Sashimi & Hand Rolls", jp: "刺身", note: "Freshly chilled, cut to order.", items: [
    { n: "Salmon & Tuna Sashimix 60g", d: "", p: "289" },
    { n: "Salmon & Tuna Sashimix 230g", d: "", p: "999" },
    { n: "Sashimi Platter 800g", d: "", p: "3,499" },
    { n: "Sashimi Platter 1.2kg", d: "", p: "5,599" },
    { n: "Salmon Belly Sashimi", d: "", p: "399" },
    { n: "Unagi Sashimi", d: "Eel", p: "449" },
    { n: "Gunkan", d: "Spicy salmon, spicy tuna or fish roe", p: "229" },
    { n: "6s Hosomaki", d: "Crab or fruits ₱185 · salmon, tuna, salmon cheese or salmon avo ₱209", p: "185" },
    { n: "Temaki 1pc", d: "Crazy crab ₱189 · tuna ₱199 · spicy tuna ₱219 · salmon ₱255 · spicy salmon ₱275", p: "189" },
    { n: "Onigiri 1pc", d: "Spicy crab ₱89 · tuna mayo or Asian pork ₱99 · beef & mushroom ₱129", p: "89" }
  ]},
  { id: "sets", name: "Sushi Sets & Platters", jp: "盛り合わせ", note: "Fresh ingredients, masterful craft.", items: [
    { n: "12's Assorted", d: "", p: "419" },
    { n: "20's Lunar Festival", d: "", p: "819" },
    { n: "20's with Salmon", d: "", p: "999" },
    { n: "40s California Platter", d: "", p: "1,399" },
    { n: "Premium 40's", d: "", p: "1,499" },
    { n: "Tuna Set / Salmon Set", d: "", p: "1,499" },
    { n: "Sushi Boat 35s", d: "", p: "1,599" },
    { n: "57 Happy Bites", d: "", p: "1,999" },
    { n: "72s Deluxe Platter", d: "With premium aburi flavors", p: "3,459" }
  ]},
  { id: "party", name: "Party Platters", jp: "パーティー", note: "Perfect for sharing.", items: [
    { n: "Kani Salad Family", d: "", p: "999" },
    { n: "Japchae Noodles Family", d: "", p: "999" },
    { n: "CSR 51s", d: "Crab salad rolls", p: "1,599", tag: "best" },
    { n: "Premium CSR 51s", d: "", p: "1,699" },
    { n: "Deep Fried Boat", d: "", p: "1,579" },
    { n: "Sushi Boat", d: "", p: "1,579", tag: "best" },
    { n: "Sushi Cake", d: "Layered sushi rice, fresh salmon, tuna, crazy crab, cream cheese, mango, avocado, teriyaki drizzle", p: "1,898" },
    { n: "40s Shrimp Tempura", d: "", p: "2,645" },
    { n: "Com-Boat", d: "", p: "2,998" },
    { n: "50s Korean Boneless Fried Chicken", d: "", p: "3,999", tag: "new" }
  ]},
  { id: "baked", name: "Cheesy Baked Sushi", jp: "焼き寿司", note: "Mini · Regular · Family. Comes with nori packs (1 · 2 · 4).", items: [
    { n: "California Cheesy Baked", d: "Mini ₱359 · Regular ₱609 · Family ₱1,189", p: "359", tag: "best" },
    { n: "Cheesy Salmon / Tuna Baked", d: "Mini ₱429 · Regular ₱809 · Family ₱1,589", p: "429" },
    { n: "Luncheon Meat Cheesy Baked", d: "Mini ₱359 · Regular ₱699 · Family ₱1,399", p: "359" }
  ]},
  { id: "salad", name: "Salads & Bento", jp: "弁当", note: "Fresh, crunchy, delicious.", items: [
    { n: "Classic Crab Salad Roll", d: "6s ₱229 · 15s ₱529 · 24s ₱819", p: "229", tag: "best" },
    { n: "Premium Crab Salad Roll", d: "With cream cheese. 6s ₱239 · 15s ₱579 · 24s ₱899", p: "239", tag: "new" },
    { n: "Kani Salad Solo", d: "", p: "299" },
    { n: "Crunchy Salmon Salad", d: "Fresh salmon, crispy rice, creamy sauce, lettuce", p: "499" },
    { n: "Bento A", d: "Braised pork, yasai itame, California Expo maki, steamed rice", p: "499" },
    { n: "Bento B", d: "Cheesy salmon spring roll, yasai itame, California maki, steamed rice", p: "499" },
    { n: "Bento C", d: "Korean boneless chicken, crab salad roll, kimchi, steamed rice", p: "499" },
    { n: "Bento D", d: "Shrimp tempura, yasai itame, California maki, steamed rice", p: "499" },
    { n: "Add 60g sashimi to any bento", d: "", p: "199" }
  ]},
  { id: "rice", name: "Donburi & Katsu", jp: "丼物", note: "Bowls of happiness.", items: [
    { n: "Ebidon", d: "Shrimp rice bowl", p: "279", tag: "best" },
    { n: "Butadon", d: "Pork", p: "259" },
    { n: "Luncheon Meat Rice Bowl", d: "", p: "269" },
    { n: "Karaagedon", d: "Chicken", p: "279" },
    { n: "Gyudon", d: "Beef", p: "299" },
    { n: "Kimchi Rice", d: "Luncheon meat ₱269 · Korean shrimp ₱299 · Yakiniku beef ₱349", p: "269" },
    { n: "Wagyu Curry Rice Bowl", d: "", p: "559" },
    { n: "Jumbo Katsu", d: "Pork or chicken", p: "349", tag: "best" },
    { n: "Shrimp Tempura Meal", d: "", p: "399" },
    { n: "Jumbo Katsudon", d: "", p: "439" },
    { n: "Jumbo Curry Katsu", d: "", p: "449" },
    { n: "Salmon Curry Katsu", d: "", p: "599" },
    { n: "Chicken Biryani", d: "Premium biryani rice, masala, garlic aioli, tomato sauce. 1pc ₱499 · 2pc ₱679", p: "499" }
  ]},
  { id: "ramen", name: "Ramen & Noodles", jp: "ラーメン", note: "Rich broths, made fresh.", items: [
    { n: "Japchae Solo", d: "Korean glass noodles with vegetables and beef", p: "279" },
    { n: "Shrimp Yakisoba", d: "Stir-fried noodles with vegetables and shrimp", p: "349" },
    { n: "Tantanmen Ramen", d: "Spicy creamy sesame broth, minced pork", p: "469", tag: "spicy" },
    { n: "Tonkotsu Ramen", d: "Pork bone broth, braised pork, egg, green onions", p: "479", tag: "best" },
    { n: "Miso Ramen", d: "Savory miso broth, braised pork, corn", p: "539", tag: "spicy" },
    { n: "Wagyu Ramen", d: "Wagyu cubes, egg and green onions", p: "599" },
    { n: "Add-ons", d: "Ajitsuke egg or noodles ₱78 · chashu or spicy ground pork ₱109 · ramen soup ₱159", p: "78" }
  ]},
  { id: "hot", name: "Appetizers & Hot Food", jp: "前菜", note: "Made fresh daily.", items: [
    { n: "Miso Soup", d: "", p: "129" },
    { n: "Premium Cheese Sticks 6pc", d: "", p: "199" },
    { n: "Edamame", d: "", p: "229" },
    { n: "Korean Shrimp 6–8pc", d: "Yangnyeom (spicy) or soy glaze (sweet)", p: "239" },
    { n: "Yasai", d: "Vegetable and pork", p: "249" },
    { n: "Yasai Itame", d: "Stir-fried mixed vegetables", p: "249" },
    { n: "Chicken Karaage", d: "3pcs ₱249 · 5pcs ₱375", p: "249" },
    { n: "Shrimp Tempura", d: "4pc ₱289 · 8pc ₱539", p: "289", tag: "best" },
    { n: "Cheesy Tteokbokki", d: "Rice and fish cakes in savory tteokbokki and cheese sauce", p: "299" },
    { n: "Doritos Nachos", d: "Half ₱299 · Whole ₱568", p: "299" },
    { n: "Gyoza 6pc", d: "", p: "345" },
    { n: "Sizzling Tofu", d: "", p: "379" },
    { n: "Boneless Chicken", d: "4pc ₱379 · 8pc ₱678. Soy glazed, yangnyeom or spicy Korean BBQ", p: "379" },
    { n: "Salmon Cheese Spring Roll", d: "", p: "399" },
    { n: "J2", d: "Japchae Korean noodles with 8pc California maki", p: "449" }
  ]},
  { id: "sweets", name: "Desserts & Cookies", jp: "甘味", note: "Simple, refined, delicious. Cookies are handmade, about 100g each.", items: [
    { n: "MK Cookies", d: "Double chocolate s'mores, ube cookies & cream, Biscoff s'mores, matcha cheesecake, red velvet, strawberries & dark chocolate, coffee crumble, mint Oreo", p: "89" },
    { n: "Chocolate Chip Walnut Cookie", d: "", p: "85" },
    { n: "Mango Graham Bar", d: "", p: "109" },
    { n: "Cookies & Cream Bar", d: "", p: "109" },
    { n: "Pistachio Kunafa Cookie", d: "", p: "129", tag: "new" },
    { n: "Dubai Chewy Cookie", d: "Soft cookie filled with pistachio kunafa", p: "189", tag: "new" },
    { n: "Classic Tiramisu", d: "", p: "199" },
    { n: "Biscoff Tiramisu", d: "", p: "239" },
    { n: "Crepe Maki Dessert", d: "Crepe rolled with strawberry, banana, mango and chocolate", p: "269" }
  ]},
  { id: "drinks", name: "Drinks", jp: "飲み物", note: "Cool, fresh, delicious.", items: [
    { n: "Bottled Water", d: "", p: "30" },
    { n: "Soft Drinks in Can", d: "Coke, Coke Zero, Sprite, Pepsi, Mountain Dew, Mirinda, Mug, Del Monte pineapple", p: "89" },
    { n: "Red Horse / Pale Pilsen", d: "", p: "90" },
    { n: "Welch's Flavored Soda", d: "Orange, strawberry, white grape, grape, shine muscat", p: "99" },
    { n: "Fresh Juices", d: "Orange, cucumber lemonade, cranberry, pineapple, pineapple corn, apple, mango", p: "119" },
    { n: "Mexican Beer", d: "", p: "149" },
    { n: "Classic Mojito / Margarita", d: "", p: "199" },
    { n: "Tequila Sunrise", d: "", p: "219" },
    { n: "Fresh Fruit Shake", d: "Mango graham, avocado or banana, with or without pearl", p: "249" }
  ]}
];
