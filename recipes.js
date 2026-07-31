const RECIPES = [
  {
    id: "aloo-baingan", title: "Aloo Baingan", category: "Mains", page: 1,
    summary: "A homestyle potato and eggplant curry warmed with whole spices.",
    ingredients: ["Potatoes", "Eggplant (baingan)", "Oil", "Cumin seeds", "Cinnamon", "Bay leaf", "Black cardamom", "Ginger", "Green chilli", "Tomato", "Turmeric", "Red chilli powder", "Coriander powder", "Cumin powder", "Garam masala", "Salt", "Water, as needed"],
    steps: [
      "Peel the potatoes and eggplant, then cut both into small pieces.",
      "Heat oil. Add the potatoes and eggplant and fry for 1-2 minutes.",
      "Add cumin, cinnamon, bay leaf, black cardamom, ginger, and green chilli.",
      "Add tomato and cook, then mix in turmeric, red chilli, coriander powder, cumin powder, garam masala, and salt.",
      "Cover and cook on low heat for about 15 minutes. Add a little water if you prefer more gravy."
    ]
  },
  {
    id: "lemon-rice", title: "Lemon Rice", category: "Rice & Dal", page: 1,
    summary: "Bright, tangy rice with toasted lentils, peanuts, curry leaves, and lemon.",
    ingredients: ["Cooked rice", "Oil", "Mustard seeds", "Chana dal", "Urad dal", "Green chillies", "Peanuts", "Curry leaves", "Turmeric", "Salt", "Lemon juice"],
    steps: [
      "Heat oil and let the mustard seeds crackle.",
      "Add chana dal, urad dal, peanuts, green chillies, and curry leaves; fry until fragrant.",
      "Add turmeric and salt, then fold in the cooked rice.",
      "Finish with lemon juice and mix well."
    ]
  },
  {
    id: "puri-aata", title: "Puri Aata", category: "Breakfast & Snacks", page: 2,
    summary: "Spiced puri dough paired with a mustard-tempered potato filling.",
    ingredients: ["Boiled potatoes", "Oil", "Mustard seeds", "Chana dal", "Urad dal", "Asafoetida (hing)", "Dried red chilli", "Curry leaves", "Ginger", "Green chilli", "Onion", "Turmeric", "Lemon juice", "Whole-wheat flour", "Salt", "Ajwain", "Red chilli powder", "Coriander powder"],
    steps: [
      "For the filling, heat oil and add mustard seeds, chana dal, urad dal, hing, dried red chilli, and curry leaves. Let them sputter.",
      "Add ginger, green chilli, and onion. Stir in turmeric and the boiled potatoes; mix well.",
      "Cook the potato mixture for about 5 minutes and finish with lemon juice.",
      "For the dough, mix whole-wheat flour, salt, ajwain, hing, red chilli powder, coriander powder, and turmeric.",
      "Add a little oil, then enough water to form a dough. Rest it for 5 minutes before shaping and cooking."
    ]
  },
  {
    id: "aloo-palak-gajar", title: "Aloo Palak Gajar", category: "Mains", page: 3,
    summary: "Potato, spinach, and carrot cooked with ginger, tomato, and warming spices.",
    ingredients: ["Spinach", "Carrots", "Potatoes", "Oil", "Dried red chilli", "Bay leaf", "Cumin seeds", "Garlic", "Ginger", "Onion", "Tomato", "Green chilli", "Turmeric", "Red chilli powder", "Coriander powder", "Salt", "Water, as needed"],
    steps: [
      "Chop the spinach, and cut the carrots and potatoes into cubes.",
      "Heat oil. Add dried red chilli, bay leaf, cumin, garlic, ginger, and onion.",
      "Add the potatoes and carrots. Cover and cook, stirring occasionally.",
      "Add tomato, green chilli, turmeric, red chilli powder, and coriander powder. Add a little water and cook the masala for 3-4 minutes.",
      "Add the spinach, mix, and cook until soft. Season with salt and continue cooking until excess water evaporates."
    ]
  },
  {
    id: "banarasi-chutney-paneer", title: "Banarasi Chutney Paneer", category: "Mains", page: 4,
    summary: "Paneer in a bright herb, cashew, yogurt, and spice gravy.",
    ingredients: ["Paneer", "Ghee", "Onion", "Ginger", "Coriander leaves, ¾ portion", "Mint leaves, ¼ portion", "Cashews", "Green chilli", "Tomato", "Yogurt", "Red chilli powder", "Turmeric", "Coriander powder", "Special masala", "Oil", "Asafoetida", "Cloves", "Black pepper", "Cinnamon", "Bay leaf", "Cumin seeds", "Fenugreek seeds", "Dried red chilli", "Salt", "Sugar", "Amchur", "Cream", "Raisins"],
    steps: [
      "Fry paneer in ghee, then soak it briefly in water to soften.",
      "Fry chopped onion and ginger just until softened.",
      "Blend coriander, mint, cashews, green chilli, and tomato into a chutney.",
      "Mix yogurt with red chilli powder, turmeric, coriander powder, and special masala.",
      "Heat oil with hing, cloves, black pepper, cinnamon, bay leaf, cumin, fenugreek, and dried red chilli.",
      "Add the yogurt mixture and chutney. Cook slowly with salt, sugar, and amchur.",
      "Add black pepper and cream. Roast raisins and cashews separately, then add them to the gravy with the paneer."
    ]
  },
  {
    id: "mixed-dal-sambar", title: "Mixed-Dal Sambar", category: "Rice & Dal", page: 5,
    summary: "A three-lentil sambar built from toor, chana, and moong dal.",
    ingredients: ["Toor dal, ½ cup", "Chana dal, 2 tbsp", "Moong dal, 2 tsp", "Salt", "Green chilli", "Turmeric", "Garlic", "Water", "Ghee, 2 tbsp", "Cumin seeds", "Ginger", "Dried red chilli", "Onion", "Tomato", "Garam masala"],
    steps: [
      "Soak all three dals for 30-60 minutes, then drain.",
      "Transfer to a pressure cooker with salt, green chilli, turmeric, garlic, and about three times as much water.",
      "Pressure-cook for 3-4 whistles, then stir.",
      "Heat ghee in a pan. Add cumin, ginger, garlic, dried and green chillies, onion, tomato, and salt; cook on high heat.",
      "Add turmeric, garam masala, and a few drops of water. Stir the tempering into the cooked dal."
    ]
  },
  {
    id: "baingan-bharta", title: "Baingan Bharta", category: "Mains", page: 6,
    summary: "Smoky mashed eggplant with onion, tomato, and a simple masala.",
    ingredients: ["Roasted and mashed eggplant", "Oil", "Cumin seeds", "Asafoetida", "Onion", "Ginger", "Green chilli", "Turmeric", "Red chilli powder", "Coriander powder", "Cumin powder", "Tomato", "Salt", "Garam masala"],
    steps: [
      "Heat oil and add cumin seeds and hing.",
      "Add onion, ginger, and green chilli, followed by turmeric, red chilli powder, coriander powder, and cumin powder.",
      "Cook briefly, then add tomato and mix.",
      "Add the mashed eggplant, salt, and garam masala. Mix and cook over medium heat until well combined."
    ]
  },
  {
    id: "karela-fry", title: "Karela Fry", category: "Mains", page: 7,
    summary: "Golden bitter melon with onion, tomato, and garam masala.",
    ingredients: ["Karela (bitter melon)", "Salt", "Turmeric", "Onion", "Cumin seeds", "Coriander powder", "Chilli", "Tomato", "Oil", "Garam masala"],
    steps: [
      "Remove the tough covering and cut the karela into rounds.",
      "Coat with salt and turmeric and leave for 15 minutes, then wash 3-4 times and pat dry.",
      "Cook onion with cumin, turmeric, coriander powder, chilli, and tomato.",
      "In a separate pan, fry the karela over high heat until golden brown.",
      "Add the fried karela to the onion-tomato mixture. Season with salt and garam masala and cook for about 10 minutes."
    ]
  },
  {
    id: "roasted-brussels-sprouts", title: "Roasted Brussels Sprouts", category: "Sides & Chutneys", page: 8,
    summary: "Oven-roasted sprouts finished with a reduced balsamic glaze.",
    ingredients: ["Brussels sprouts", "Oil", "Salt", "Pepper", "Balsamic vinegar of Modena"],
    steps: [
      "Clean the Brussels sprouts and remove any old leaves or center debris. Wash well.",
      "Trim the ends and transfer the sprouts to a baking tray.",
      "Coat with oil, salt, and pepper and arrange cut-side down.",
      "Roast for 25-30 minutes.",
      "Reduce balsamic vinegar by half on the stove and drizzle the glaze over the sprouts."
    ]
  },
  {
    id: "aloo-paratha", title: "Aloo Paratha", category: "Breakfast & Snacks", page: 9,
    summary: "Whole-wheat flatbreads stuffed with warmly spiced potatoes.",
    ingredients: ["Whole-wheat flour", "Salt", "Water", "Oil", "Boiled potatoes", "Green chilli", "Cumin powder", "Coriander powder", "Red chilli powder", "Fresh coriander", "Butter or ghee"],
    steps: [
      "Combine flour and salt in a bowl. Add water little by little until a soft dough forms.",
      "Rub with a little oil, cover, and rest the dough for 5 minutes.",
      "Mash the boiled potatoes with green chilli, cumin powder, coriander powder, red chilli powder, fresh coriander, and salt.",
      "Divide the dough into large portions, flatten, and add the potato filling.",
      "Seal, roll, and cook each paratha with butter or ghee until browned on both sides."
    ]
  },
  {
    id: "pumpkin-sabzi", title: "Pumpkin Sabzi", category: "Mains", page: 10,
    summary: "A fragrant pumpkin curry with fennel, fenugreek, and amchur.",
    ingredients: ["Pumpkin (kaddu)", "Oil", "Ginger", "Green chilli", "Asafoetida", "Cumin seeds", "Fennel seeds", "Bay leaf", "Fenugreek seeds", "Dried chilli", "Red chilli powder", "Turmeric", "Coriander powder", "Water", "Amchur powder"],
    steps: [
      "Heat oil with hing, cumin, fennel, bay leaf, fenugreek, dried chilli, ginger, and green chilli.",
      "Add the pumpkin and stir.",
      "Mix in red chilli powder, turmeric, and coriander powder.",
      "Add a little water, cover, and cook for about 10 minutes, or until tender.",
      "Finish with amchur powder."
    ]
  },
  {
    id: "bhindi", title: "Bhindi", category: "Mains", page: 11,
    summary: "Simple okra with fenugreek, green chilli, and onion.",
    ingredients: ["Bhindi (okra)", "Oil", "Fenugreek seeds", "Green chilli", "Turmeric", "Salt", "Onion"],
    steps: [
      "Heat oil in a kadai and add fenugreek seeds, green chilli, and turmeric.",
      "Add the bhindi and mix thoroughly. Season with salt.",
      "When the bhindi is half cooked, add the onion and continue frying until done."
    ]
  },
  {
    id: "palak-paneer", title: "Palak Paneer", category: "Mains", page: 12,
    summary: "Creamy spinach and paneer with whole spices and kasuri methi.",
    ingredients: ["Paneer", "Spinach", "Onions, 2", "Ginger", "Garlic", "Green chilli", "Ghee, 2 tbsp", "Oil", "Bay leaves", "Cloves", "Cumin seeds", "Turmeric", "Coriander powder", "Red chilli powder", "Kasuri methi", "Tomato", "Salt", "Water", "Cream"],
    steps: [
      "Blend the onions with ginger, garlic, and green chilli.",
      "Heat ghee with a little oil. Add bay leaves, cloves, and cumin, then fry the onion mixture.",
      "Add turmeric, coriander powder, red chilli powder, kasuri methi, tomato, and salt; cook the masala.",
      "Add water, cream, spinach, and paneer. Simmer until the flavors come together."
    ]
  },
  {
    id: "rasam", title: "Rasam", category: "Rice & Dal", page: 13,
    summary: "A light tomato-tamarind broth with rasam powder and a garlic tempering.",
    ingredients: ["Tomatoes", "Water", "Turmeric", "Salt", "Small piece of tamarind", "Coriander leaves", "Curry leaves", "Rasam powder", "Oil", "Mustard seeds", "Cumin seeds", "Dried red chilli", "Asafoetida", "Garlic cloves"],
    steps: [
      "Quarter the tomatoes and boil them in water until completely cooked and the skins loosen.",
      "Mash well to infuse the water; remove any large pieces of skin if needed.",
      "Add turmeric, salt, tamarind, coriander leaves, curry leaves, and rasam powder. Bring to a boil.",
      "For the tempering, heat oil with mustard, cumin, dried red chilli, hing, and smashed garlic. Add it to the rasam.",
      "Boil for 2 minutes and adjust the seasoning."
    ]
  },
  {
    id: "spinach-pulao", title: "Spinach Pulao", category: "Rice & Dal", page: 14,
    summary: "Green spinach rice with whole spices and mixed vegetables.",
    ingredients: ["Rice", "Green chillies, 4", "Garlic", "Ginger", "Spinach, 2 bowls", "Water, 1 tbsp plus more for cooking", "Salt, 2 tsp", "Garam masala, 1 tsp", "Oil", "Dalchini (cinnamon), 2 pieces", "Cloves", "Cardamom", "Onion", "Turmeric", "Frozen mixed vegetables"],
    steps: [
      "Soak the rice in water for at least 30 minutes.",
      "Blend green chillies, garlic, ginger, spinach, 1 tablespoon water, salt, and garam masala into a paste.",
      "Heat oil in a kadai. Add cinnamon, cloves, cardamom, and onion; cook for a few minutes.",
      "Add the spinach paste, turmeric, and chilli, and cook briefly.",
      "Add frozen vegetables and a little water. When they soften, add the rice and enough water to cook it through."
    ]
  },
  {
    id: "besan-cheela", title: "Besan Cheela", category: "Breakfast & Snacks", page: 15,
    summary: "Quick savory gram-flour pancakes with onion, herbs, and green chilli.",
    ingredients: ["Besan, 1½ bowls", "Water", "Onion", "Coriander leaves", "Green chilli", "Red chilli powder", "Turmeric", "Asafoetida", "Garam masala", "Salt", "Oil"],
    steps: [
      "Finely chop the onion, coriander, and green chilli.",
      "Mix the besan with water, red chilli powder, turmeric, hing, garam masala, and salt to make a pourable batter.",
      "Fold the chopped vegetables and herbs into the batter.",
      "Heat a pan with a little oil, pour in batter, and spread it in a circle. Cook both sides until golden."
    ]
  },
  {
    id: "pav-bhaji", title: "Pav Bhaji", category: "Mains", page: 16,
    summary: "Buttery mashed vegetables with capsicum and pav bhaji masala.",
    ingredients: ["Potatoes", "Cauliflower", "Mixed vegetables", "Butter", "Oil", "Salt", "Onion", "Tomatoes", "Green chilli", "Ginger-garlic paste", "Capsicum", "Red chilli powder", "Turmeric", "Pav bhaji masala", "Water", "Coriander leaves"],
    steps: [
      "Boil the potatoes, cauliflower, and other vegetables with butter, salt, and minimal water, then mash.",
      "Heat butter and oil in a pan. Add onion and cook without browning.",
      "Add tomatoes, green chilli, ginger-garlic paste, salt, capsicum, red chilli powder, turmeric, butter, and pav bhaji masala.",
      "Add the boiled, mashed vegetables and mix thoroughly.",
      "Add more butter and masala, then water as needed for the desired texture. Finish with coriander."
    ]
  },
  {
    id: "chilli-paneer", title: "Chilli Paneer", category: "Mains", page: 17,
    summary: "Crisp paneer tossed with capsicum, chilli sauces, and a glossy cornflour sauce.",
    ingredients: ["Paneer", "Maida", "Cornflour", "Salt", "Black pepper", "Oil", "Garlic", "Onion", "Capsicum", "Green chilli", "Tomato", "Soy sauce", "Green chilli sauce", "Red chilli sauce", "Tomato ketchup", "Schezwan chutney", "Water"],
    steps: [
      "Mix maida, cornflour, salt, and black pepper. Coat the paneer in the mixture.",
      "Shallow-fry the paneer until golden; set aside.",
      "Heat oil and stir-fry garlic, onion, capsicum, green chilli, and tomato.",
      "Add salt, soy sauce, green chilli sauce, red chilli sauce, ketchup, and Schezwan chutney.",
      "Mix cornflour with water and add enough slurry to bring the sauce to the desired consistency. Toss in the paneer."
    ]
  },
  {
    id: "almond-paneer-curry", title: "Almond Paneer Curry", category: "Mains", page: 18,
    summary: "A celebratory paneer, potato, and bell-pepper curry in an almond-tomato sauce.",
    ingredients: ["Almonds, 1 handful", "Paneer", "Potatoes, 2", "Bell pepper", "Tomatoes, 2", "Garlic, 1 inch", "Green chillies, 4", "Oil", "Salt", "Cloves, 5-6", "Green cardamom, 3-4", "Cinnamon sticks, 2", "Cumin seeds, 2 tbsp", "Coriander powder", "Turmeric", "Cumin powder", "Garam masala", "Water, 1-1½ cups", "Fresh cream, ½ cup", "Coriander leaves"],
    steps: [
      "Soak the almonds for 2 hours. Fry cubed paneer with salt; set aside.",
      "Separately stir-fry the bell pepper and chopped potatoes with salt.",
      "Peel the almonds and blend them with the tomatoes, garlic, and green chillies into a thick paste.",
      "Heat oil. Add cloves, cardamom, cinnamon, and cumin seeds.",
      "Add the almond-tomato paste and a little salt, followed by coriander powder, turmeric, cumin powder, and a little garam masala.",
      "When the sauce is golden brown, add the fried paneer, potatoes, and bell pepper. Mix well.",
      "Add water and simmer for 10 minutes. Finish with cream and coriander."
    ]
  },
  {
    id: "paneer-peas-curry", title: "Paneer & Peas Curry", category: "Mains", page: 19,
    summary: "Fried paneer and green peas in a classic onion-tomato gravy.",
    ingredients: ["Paneer", "Green peas", "Ghee", "Oil", "Onion", "Ginger", "Tomato", "Bay leaf", "Dried red chilli", "Cumin seeds", "Turmeric", "Chilli powder", "Coriander powder", "Cumin powder", "Garam masala", "Water, 1 cup", "Salt", "Coriander leaves"],
    steps: [
      "Heat ghee and fry the paneer; set aside. Fry onion, ginger, and tomato in the same pan.",
      "In another pan, heat oil with bay leaf, dried red chilli, and cumin.",
      "Add turmeric, chilli powder, coriander powder, cumin powder, and garam masala. Cook on low heat for 5-7 minutes.",
      "Add the cooked tomato mixture, 1 cup water, peas, and salt. Cook for 8-10 minutes.",
      "Add the fried paneer and finish with coriander leaves."
    ]
  },
  {
    id: "shahi-paneer", title: "Shahi Paneer", category: "Mains", page: 20,
    summary: "Rich paneer with cashew-onion gravy and sautéed capsicum.",
    ingredients: ["Paneer", "Oil", "Black cardamom", "Onion", "Tomato", "Cashews", "Green chilli", "Ginger", "Capsicum", "Turmeric", "Chilli powder", "Cumin powder", "Garam masala", "Water", "Ghee", "Coriander leaves"],
    steps: [
      "Heat oil with black cardamom. Add onion, tomato, cashews, green chilli, and ginger; fry, cool, and grind without water.",
      "Separately fry capsicum, onion, and paneer.",
      "Heat turmeric, chilli powder, and cumin powder. Add the ground curry and cook for 2 minutes.",
      "Add garam masala. Once the masala is cooked, add water and the fried onion, capsicum, and paneer.",
      "Finish with ghee and coriander."
    ]
  },
  {
    id: "paneer-potato-capsicum", title: "Paneer, Potato & Capsicum", category: "Mains", page: 21,
    summary: "A hearty paneer curry with potato, peas, capsicum, and whole spices.",
    ingredients: ["Paneer", "Potato", "Capsicum", "Green peas", "Oil", "Salt", "Turmeric", "Dried red chilli", "Bay leaf", "Cinnamon", "Cardamom", "Cloves", "Ginger", "Cumin powder", "Kashmiri red chilli powder", "Water, about 100 g/ml as written", "Green chilli", "Yogurt", "Garam masala", "Ghee"],
    steps: [
      "Marinate paneer with salt and turmeric, then fry it in oil and set aside.",
      "Peel the potato and cut into eight pieces; cut the capsicum into pieces.",
      "Heat oil with dried red chilli, bay leaf, cinnamon, cardamom, and cloves. Add the potato and fry.",
      "Make a paste of ginger, turmeric, cumin powder, Kashmiri red chilli powder, and water. Add it to the potato and fry for 6 minutes.",
      "Add salt and capsicum; cover and cook briefly. Add green chilli and yogurt over low heat and stir quickly.",
      "Cook uncovered on low. Add peas and water, bring to a boil, then add paneer and simmer until bubbling.",
      "Finish with garam masala, ghee, and green chilli."
    ]
  },
  {
    id: "toor-dal-sambar", title: "Toor Dal Sambar", category: "Rice & Dal", page: 22,
    summary: "A pressure-cooked sambar with vegetables, tamarind, and curry leaves.",
    ingredients: ["Toor dal", "Water", "Salt", "Turmeric", "Oil", "Mustard seeds", "Asafoetida", "Curry leaves", "Onion", "Frozen mixed vegetables", "Tomato", "Tamarind water", "Chilli powder", "Sambar masala", "Coriander leaves"],
    steps: [
      "Soak the toor dal for 15 minutes and wash it 2-3 times.",
      "Pressure-cook with 2 cups water, salt, and turmeric for 5-6 whistles.",
      "Heat oil. Add mustard seeds, hing, curry leaves, onion, and frozen vegetables; fry for 3-4 minutes.",
      "Add tomato, then tamarind water and additional water. Cook for 5 minutes with turmeric and chilli powder.",
      "Add sambar masala, then the cooked dal. Adjust with water and salt.",
      "Cook on low heat for 15-17 minutes; blend if desired. Add coriander and cook 2 minutes more."
    ]
  },
  {
    id: "bread-pizza", title: "Bread Pizza", category: "Breakfast & Snacks", page: 23,
    summary: "The grad-school shortcut: loaded, cheesy pizza built on sliced bread.",
    ingredients: ["Bread", "Pizza sauce", "Onion", "Tomato", "Capsicum", "Corn", "Chilli flakes", "Oregano", "Mixed herbs", "Salt", "Cheese"],
    steps: [
      "Chop the onion, tomato, and capsicum and combine them with corn.",
      "Spread a thin layer of pizza sauce on each bread slice.",
      "Season the vegetables with chilli flakes, oregano, mixed herbs, and salt.",
      "Spread the vegetable mixture over the bread and add plenty of cheese.",
      "Bake for 5-7 minutes at 450°F, checking near the end."
    ]
  },
  {
    id: "upma", title: "Upma", category: "Breakfast & Snacks", page: 24,
    summary: "Rava cooked with ginger, mustard, curry leaves, lentils, and cashews.",
    ingredients: ["Rava (semolina), 1 cup", "Ghee, 1½ tbsp", "Oil", "Mustard seeds", "Urad dal, 1 tsp", "Chana dal", "Green chilli", "Ginger", "Curry leaves", "Onion", "Cashews", "Salt", "Water, 3½ times the amount of rava"],
    steps: [
      "Finely chop the ginger, onion, and green chilli.",
      "Roast the rava in ghee over low heat for a few minutes; set aside.",
      "Heat oil. Add mustard seeds, urad dal, chana dal, green chilli, ginger, curry leaves, onion, and cashews; cook until fragrant.",
      "Add water equal to 3½ times the volume of rava and season with salt.",
      "When the water boils, stir in the roasted rava and cook until thickened."
    ]
  },
  {
    id: "beetroot-sabzi", title: "Beetroot Sabzi", category: "Mains", page: 25,
    summary: "South Indian-style beetroot with a lentil tempering and coconut.",
    ingredients: ["Beetroot", "Oil", "Mustard seeds", "Dried red chillies", "Curry leaves", "Urad dal", "Salt", "Turmeric", "Cumin seeds", "Water, if needed", "Shredded coconut"],
    steps: [
      "Heat oil with mustard seeds, dried red chillies, curry leaves, urad dal, and cumin.",
      "Add the beetroot pieces, salt, and turmeric.",
      "Cover and cook until the beetroot is tender, adding water only if needed.",
      "Remove the lid, add shredded coconut, and fry for 5 minutes."
    ]
  },
  {
    id: "kadhi-pakori", title: "Kadhi Pakori", category: "Mains", page: 26,
    summary: "Onion pakoras simmered in a tangy besan-yogurt kadhi.",
    ingredients: ["Onion", "Ginger", "Green chilli", "Baking soda", "Ajwain", "Besan", "Yogurt", "Red chilli powder", "Salt", "Water", "Turmeric", "Oil", "Mustard seeds", "Cumin seeds", "Dried red chilli", "Asafoetida"],
    steps: [
      "For the pakoras, mix onion, ginger, green chilli, a pinch of baking soda, ajwain, besan, yogurt, red chilli, salt, and a little water into a lump-free batter.",
      "Heat oil and test it with a small drop of batter. Fry spoonfuls until cooked and set aside.",
      "For the kadhi, whisk besan, yogurt, turmeric, and water to a smooth consistency.",
      "Heat oil in a kadai with mustard seeds, cumin seeds, dried red chilli, and hing. Add the besan-yogurt mixture.",
      "Cook on low heat, stirring, until the kadhi boils and thickens. Add the pakoras near the end and simmer together."
    ]
  },
  {
    id: "paneer-bhurji", title: "Paneer Bhurji", category: "Mains", page: 27,
    summary: "Soft crumbled paneer cooked quickly with onion, tomato, and kasuri methi.",
    ingredients: ["Soft paneer", "Oil", "Butter", "Cumin seeds", "Ginger-garlic paste", "Green chilli", "Onion", "Chilli powder", "Coriander powder", "Tomato purée", "Salt", "Kasuri methi powder", "Fresh coriander"],
    steps: [
      "Heat oil and butter with cumin seeds.",
      "Add ginger-garlic paste, green chilli, and chopped onion; sauté.",
      "Add chilli powder, coriander powder, tomato purée, and salt. Fry for 3-4 minutes.",
      "Crumble in the soft paneer and mix gently.",
      "Finish with kasuri methi powder and coriander."
    ]
  },
  {
    id: "suji-halwa", title: "Suji Halwa", category: "Sweets", page: 28,
    summary: "Golden semolina halwa with cardamom, saffron, and fried nuts.",
    ingredients: ["Ghee", "Suji (semolina)", "Besan", "Water, 3 cups", "Milk", "Sugar", "Cardamom", "Saffron water", "Almonds", "Cashews", "Raisins"],
    steps: [
      "Heat ghee and roast the almonds, cashews, and raisins over low heat until browned; remove and set aside.",
      "In the same pan, roast the semolina with a little besan over low heat until golden brown and aromatic.",
      "Separately boil water with sugar and cardamom. Combine milk, water, and saffron water as noted.",
      "Carefully stir the warm liquid into the roasted rava.",
      "Simmer for about 3 minutes, then mix gently with the fried nuts and a final spoonful of ghee."
    ]
  },
  {
    id: "sabudana-khichdi", title: "Sabudana Khichdi", category: "Breakfast & Snacks", page: 29,
    summary: "Tapioca pearls with peanut, potato, green chilli, and ghee.",
    ingredients: ["Soaked sabudana", "Peanuts, 2 cups", "Salt", "Ghee", "Green chillies, 5", "Potatoes", "Coriander leaves"],
    steps: [
      "Roast the peanuts and grind them into a powder.",
      "Mix the soaked sabudana with peanut powder and salt.",
      "Melt ghee in a kadai. Add slit green chillies and potato pieces and fry for a few seconds.",
      "Add the sabudana mixture and combine over medium heat.",
      "Cover and cook on low, stirring occasionally. Serve garnished with coriander leaves."
    ]
  },
  {
    id: "dosa-aloo", title: "Dosa Aloo", category: "Breakfast & Snacks", page: 30,
    summary: "The mustard, curry-leaf, and potato filling for masala dosa.",
    ingredients: ["Boiled potatoes", "Oil", "Mustard seeds", "Cumin seeds", "Urad dal", "Curry leaves", "Chillies", "Onion, long-sliced", "Salt", "Turmeric", "Coriander leaves", "Water"],
    steps: [
      "Heat oil and let the mustard seeds crackle. Add cumin and a few pinches of urad dal.",
      "Once the dal colors, add curry leaves and chillies.",
      "Add long-sliced onion and a generous pinch of salt. Cook until the onion browns.",
      "Add turmeric, coriander, and mashed boiled potatoes.",
      "Sprinkle with water, cover the pan, and cook until the filling is soft and cohesive."
    ]
  },
  {
    id: "kadhai-paneer", title: "Kadhai Paneer", category: "Mains", page: 31,
    summary: "Paneer, onion, and capsicum in a freshly ground coriander-pepper masala.",
    ingredients: ["Paneer", "Black pepper", "Fennel seeds", "Cumin seeds", "Coriander seeds", "Oil", "Garlic", "Ginger", "Onions", "Tomatoes, 1½", "Salt", "Chillies", "Capsicum", "Chilli powder", "Cream", "Water", "Garam masala", "Coriander leaves"],
    steps: [
      "Dry-roast black pepper, fennel, cumin, and coriander seeds. Cool and grind.",
      "Heat oil and fry garlic and ginger. Add thinly sliced onion, tomatoes, and salt. Cook, cool, and blend into a paste.",
      "Heat oil, add chillies and medium-sized capsicum and onion pieces. Add chilli powder and salt.",
      "Stir in the masala paste and the freshly ground spice powder; fry well.",
      "Add cream, water, and paneer. Finish with garam masala and coriander."
    ]
  },
  {
    id: "jeera-rice", title: "Jeera Rice", category: "Rice & Dal", page: 32,
    summary: "Simple basmati rice finished with ghee and cumin.",
    ingredients: ["Basmati rice", "Water", "Oil", "Salt", "Ghee", "Cumin seeds"],
    steps: [
      "Soak the basmati rice for about 20 minutes.",
      "Boil water in a pan. Add the rice, a little oil, and salt; mix well.",
      "Cook for 10-15 minutes, until the grains are tender, then drain off the water.",
      "Heat ghee with cumin seeds and gently fold the tempering through the rice."
    ]
  },
  {
    id: "khichdi", title: "Khichdi", category: "Rice & Dal", page: 33,
    summary: "Comforting rice and moong dal with a tomato, ginger, and cumin tempering.",
    ingredients: ["Rice", "Moong dal", "Water", "Salt", "Turmeric", "Ghee", "Mustard seeds", "Cumin seeds", "Onion", "Ginger", "Green chilli", "Red chilli", "Tomato"],
    steps: [
      "Combine rice and moong dal in a 1.5:1 ratio and soak for 30 minutes.",
      "Pressure-cook the rice and dal with salt and turmeric for 1-2 whistles.",
      "In a separate pan, heat ghee with mustard and cumin seeds until they pop.",
      "Add onion, ginger, green chilli, red chilli, and turmeric; cook. Add tomato and salt and cook until softened.",
      "Add the cooked rice-dal mixture and a little water. Mix and cook together briefly."
    ]
  },
  {
    id: "quick-aloo-sabzi", title: "Quick Aloo Sabzi", category: "Mains", page: 34,
    summary: "A compact potato curry from a one-line, weeknight notebook entry.",
    ingredients: ["Potatoes", "Oil", "Cumin seeds", "Mustard seeds", "Green chilli", "Onion", "Ginger-garlic paste", "Tomato", "Coriander-cumin powder", "Vegetable masala"],
    steps: [
      "Heat oil and add cumin and mustard seeds.",
      "Add green chilli, onion, and ginger-garlic paste; sauté until fragrant.",
      "Add potatoes and tomato, followed by coriander-cumin powder and vegetable masala.",
      "Cook until the potatoes are tender, adding a splash of water if needed."
    ]
  },
  {
    id: "peanut-chutney", title: "Peanut Chutney", category: "Sides & Chutneys", page: 35,
    summary: "Tangy peanut chutney with tamarind and a crisp lentil tempering.",
    ingredients: ["Peanuts", "Oil", "Onion", "Cloves", "Dried red chilli flakes, about 8", "Tamarind", "Salt", "Water", "Urad dal", "Mustard seeds", "Cumin seeds", "Dried red chillies", "Asafoetida", "Curry leaves"],
    steps: [
      "Heat oil and sauté onion, cloves, dried red chilli flakes, and tamarind.",
      "Cool the mixture, then blend it with peanuts, salt, and enough water for your preferred consistency.",
      "For the tempering, heat oil with urad dal, mustard seeds, cumin seeds, halved dried red chillies, hing, and curry leaves.",
      "Pour the tempering over the chutney. Refrigerate and use within 2-3 days."
    ]
  },
  {
    id: "dal-fry", title: "Dal Fry", category: "Rice & Dal", page: 36,
    summary: "Pressure-cooked toor dal finished with onion, tomato, ginger, and hing.",
    ingredients: ["Toor dal", "Onion", "Tomato", "Water, 2 cups", "Turmeric", "Salt", "Oil", "Dried red chilli", "Asafoetida", "Ginger-garlic paste", "Coriander leaves"],
    steps: [
      "Wash the toor dal. Put it in a pressure cooker with onion, tomato, 2 cups water, turmeric, and salt.",
      "Pressure-cook for 4 whistles and let the pressure release.",
      "Heat oil and add dried red chilli, hing, onion, ginger-garlic paste, turmeric, tomato, and salt.",
      "Add the boiled dal and coriander. Simmer briefly and serve."
    ]
  }
];

RECIPES.forEach((recipe) => {
  recipe.image = `assets/scans/page-${String(recipe.page).padStart(2, "0")}.jpg`;
});
