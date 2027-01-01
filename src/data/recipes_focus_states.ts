import { Recipe } from '../types/mealPlan';

export const FOCUS_STATE_RECIPES: Recipe[] = [
  // ================= ODISHA =================
  {
    id: 'odisha-dalma',
    title: 'Odia Dalma & Steamed Rice',
    nativeName: 'Puri Temple Dalma',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 30,
    soakHours: 0,
    proteinGrams: 12,
    summary:
      'Odisha’s signature golden toor-and-chana dal stew brimming with pumpkin, raw plantain, potato, and carrots, finished with panch phoron ghee tadka and roasted cumin-chili powder.',
    heritageNote:
      'Offered daily as Mahaprasad in the Jagannath Temple of Puri—pure, gentle, deeply nourishing, and prepared cleanly without onion or garlic.',
    imageUrl: '/src/assets/images/dish_odisha_dalma_1798829334611.jpg',
    accentHue: 'amber',
    pairings: ['Steamed rice', 'Fried papad', 'Dahi baigana'],
    ingredients: [
      { name: 'Toor dal (split pigeon peas)', quantity: 0.75, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Chana dal', quantity: 0.25, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Red pumpkin (kaddu)', quantity: 250, unit: 'g', aisle: 'Fresh Produce & Greens', prepNote: 'Large cubes' },
      { name: 'Raw plantain', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens', prepNote: 'Cubed' },
      { name: 'Potatoes (medium)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Carrots', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Fresh grated coconut', quantity: 0.5, unit: 'cup', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Panch phoron (5-spice blend)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering', prepNote: 'Dry-roasted & crushed' },
      { name: 'Dried red chilies', quantity: 3, unit: 'pcs', aisle: 'Spices & Tempering' },
      { name: 'Ginger', quantity: 1, unit: 'inch', aisle: 'Fresh Produce & Greens' },
      { name: 'Ghee', quantity: 2.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Raw white rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
    ],
    steps: [
      {
        title: 'Simmer dal with root vegetables',
        instruction:
          'Boil washed toor and chana dal together with turmeric, grated ginger, salt, and cubed pumpkin, raw plantain, potato, and carrots until tender while keeping vegetable shapes intact.',
        durationMinutes: 20,
      },
      {
        title: 'Prepare panch phoron & bhaja jeera',
        instruction:
          'Dry-roast cumin seeds and 1 dried red chili until deeply fragrant, then crush fine into signature Odia bhaja masala. In warm ghee crackle panch phoron and remaining red chilies.',
        durationMinutes: 5,
      },
      {
        title: 'Pour tadka & garnish with coconut',
        instruction:
          'Pour sizzling ghee tadka over the simmering dalma, fold in fresh grated coconut and a generous spoon of roasted cumin-chili powder, and serve warm beside fluffy rice.',
        durationMinutes: 4,
      },
    ],
  },
  {
    id: 'odisha-pakhala-bhata',
    title: 'Pakhala Bhata & Badi Chura',
    nativeName: 'Dahi Pakhala & Saga Bhaja',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['lunch'],
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 15,
    soakHours: 8,
    proteinGrams: 9,
    summary:
      'Cooling lightly fermented rice steeped with whisked curd, ginger, green chili, and roasted cumin tadka, paired with crisp crushed urad badi and mashed potato.',
    heritageNote:
      'Celebrated every March on Pakhala Dibasa across Odisha—a restorative probiotic summer meal beloved from coastal Cuttack to Sambalpur.',
    accentHue: 'emerald',
    pairings: ['Aloo bharta', 'Crisp fried badi chura', 'Green chili & lime'],
    prepAlert: 'Soak cooked cooled rice in cool water overnight (8 hrs) for gentle Dahi Pakhala.',
    ingredients: [
      { name: 'Raw white rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours', prepNote: 'Cooked & cooled' },
      { name: 'Thick plain yogurt (curd)', quantity: 1.5, unit: 'cups', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Sun-dried urad lentil badis', quantity: 0.75, unit: 'cup', aisle: 'Pantry & Accompaniments' },
      { name: 'Potatoes (medium)', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Mustard oil', quantity: 2, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Mustard seeds', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ginger', quantity: 1, unit: 'inch', aisle: 'Fresh Produce & Greens' },
      { name: 'Green chilies', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Lemons', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
    ],
    steps: [
      {
        title: 'Temper cooling curd rice',
        instruction:
          'Whisk curd smoothly into water-soaked fermented rice with salt, grated ginger, crushed green chili, and lime juice. Top with mustard seeds and curry leaves crackled in a touch of oil.',
        durationMinutes: 6,
      },
      {
        title: 'Crush smoky badi chura',
        instruction:
          'Lightly fry urad dal badis in mustard oil until crisp amber, cool slightly, and pound coarsely with garlic, dried red chili, raw onion, and salt.',
        durationMinutes: 8,
      },
    ],
  },
  {
    id: 'odisha-santula',
    title: 'Odia Santula',
    nativeName: 'Panch Phutana Santula',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 20,
    soakHours: 0,
    proteinGrams: 5,
    summary:
      'Delicate, minimally spiced Odia vegetable medley boiled with tender raw papaya, pumpkin, potato, and beans, lifted by a fragrant mustard-oil panch phoron and garlic tadka.',
    heritageNote:
      'An everyday healthy supper across Odia homes—zero heavy masalas, letting the natural sweetness of fresh market greens shine.',
    accentHue: 'forest',
    pairings: ['Whole wheat roti', 'Steamed rice & dal'],
    ingredients: [
      { name: 'Raw papaya', quantity: 200, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Potatoes (medium)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Green beans', quantity: 150, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Red pumpkin (kaddu)', quantity: 150, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Baby purple brinjals (eggplant)', quantity: 150, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Garlic cloves', quantity: 5, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Panch phoron (5-spice blend)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Mustard oil', quantity: 1.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Green chilies', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
    ],
    steps: [
      {
        title: 'Steam mixed heritage vegetables',
        instruction:
          'Boil cubed raw papaya, potato, beans, pumpkin, and brinjal softly in salted water with slit green chilies until tender.',
        durationMinutes: 14,
      },
      {
        title: 'Finish with crushed garlic & panch phoron',
        instruction:
          'Heat mustard oil, crackle panch phoron and lightly crushed garlic until pale golden, pour straight into the steamed vegetables, and toss briefly covered.',
        durationMinutes: 4,
      },
    ],
  },
  {
    id: 'odisha-chakuli-ghuguni',
    title: 'Chakuli Pitha & Odia Ghuguni',
    nativeName: 'Chakuli & Matar Ghuguni',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['breakfast', 'dinner'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 30,
    soakHours: 6,
    fermentHours: 8,
    proteinGrams: 13,
    summary:
      'Soft feathery fermented rice-and-urad griddle cakes served hot beside tangy roasted-cumin yellow pea ghuguni curry.',
    heritageNote:
      'The most beloved morning pairing in Bhubaneswar and Puri—delicate tender edges soak up warm spiced yellow-pea gravy effortlessly.',
    accentHue: 'amber',
    pairings: ['Fresh grated coconut', 'Minced onion & lime'],
    prepAlert: 'Soak dried yellow peas 8 hrs and rice/urad dal 6 hrs; ferment pitha batter overnight.',
    ingredients: [
      { name: 'Raw white rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Whole skinned urad dal', quantity: 0.5, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Dried yellow peas (matar)', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Potatoes (medium)', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Red onions', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ripe tomatoes', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ginger-garlic paste', quantity: 1, unit: 'tbsp', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Mustard oil', quantity: 2.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Ghee', quantity: 2, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Simmer aromatic Odia ghuguni',
        instruction:
          'Pressure cook soaked yellow peas and diced potato until soft. Sauté onions, ginger-garlic, tomatoes, cumin, turmeric, and garam masala in mustard oil, fold peas in, and finish with roasted cumin powder.',
        durationMinutes: 25,
      },
      {
        title: 'Cook soft tender chakuli pithas',
        instruction:
          'Spread a ladle of fermented batter gently thick on a warm greased tawa, cover 2 minutes until soft and lacy beneath, brush lightly with ghee, and serve steaming.',
        durationMinutes: 6,
      },
    ],
  },
  {
    id: 'odisha-chhena-tarkari',
    title: 'Odia Chhena Tarkari',
    nativeName: 'Chhena Aloo Tarkari',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 25,
    soakHours: 0,
    proteinGrams: 16,
    summary:
      'Golden seared homemade chhena cubes and tender potatoes braised in aromatic tomato, cumin, ginger, cinnamon, and green cardamom curry.',
    heritageNote:
      'Unlike heavy cream-based paneer gravies, Odia chhena tarkari tastes bright, light, and fragrant with whole roasted spices.',
    accentHue: 'amber',
    pairings: ['Steamed rice', 'Whole wheat roti', 'Luchi'],
    ingredients: [
      { name: 'Paneer (cottage cheese)', quantity: 350, unit: 'g', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Potatoes (medium)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ripe tomatoes', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Red onions', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Ginger', quantity: 1, unit: 'inch', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Green cardamom pods', quantity: 3, unit: 'pcs', aisle: 'Spices & Tempering' },
      { name: 'Cinnamon stick', quantity: 1, unit: 'inch', aisle: 'Spices & Tempering' },
      { name: 'Mustard oil', quantity: 2.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Lightly brown chhena & potatoes',
        instruction:
          'Pan-sear cubed chhena (paneer) and potato chunks in mustard oil until pale golden; soak paneer briefly in warm salted water so it stays pillowy.',
        durationMinutes: 8,
      },
      {
        title: 'Braise fragrant Odia gravy',
        instruction:
          'Temper bay leaf, cinnamon, cardamom, and cumin; cook onion, ginger, tomatoes, turmeric, coriander, and chili powder until glossy. Fold potatoes and chhena in and simmer until tender.',
        durationMinutes: 16,
      },
    ],
  },
  {
    id: 'odisha-besara',
    title: 'Odia Besara (Mustard Veg Curry)',
    nativeName: 'Sorisada Besara',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['lunch'],
    isCurry: true,
    dietaryStyle: 'Traditional Veg',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 25,
    soakHours: 0,
    proteinGrams: 6,
    summary:
      'Bold coastal Odisha curry of pumpkin, drumstick, brinjal, and raw plantain simmered in pungent freshly ground mustard-cumin-garlic paste and dried mango tang.',
    heritageNote:
      'Pounded mustard seeds blended gently with garlic and cumin create a sharp, golden, deeply aromatic gravy unique to Eastern India.',
    accentHue: 'amber',
    pairings: ['Steamed white rice', 'Crispy badi'],
    ingredients: [
      { name: 'Red pumpkin (kaddu)', quantity: 250, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Drumsticks (moringa)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Raw plantain', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Baby purple brinjals (eggplant)', quantity: 200, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Mustard seeds', quantity: 2, unit: 'tbsp', aisle: 'Spices & Tempering' },
      { name: 'Cumin seeds (jeera)', quantity: 1, unit: 'tbsp', aisle: 'Spices & Tempering' },
      { name: 'Garlic cloves', quantity: 6, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Dried mango slices (ambula)', quantity: 2, unit: 'pcs', aisle: 'Pantry & Accompaniments' },
      { name: 'Mustard oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Grind pungent mustard paste',
        instruction:
          'Soak mustard seeds, cumin, garlic, and red chili briefly in warm water, then grind silky smooth without overheating.',
        durationMinutes: 6,
      },
      {
        title: 'Simmer heritage vegetables & ambula',
        instruction:
          'Cook panch phoron in hot mustard oil, sear vegetables with turmeric, pour in mustard paste and warm water with soaked dried mango slices, and simmer until tender.',
        durationMinutes: 18,
      },
    ],
  },
  {
    id: 'odisha-kanika-dahi-baigana',
    title: 'Kanika & Dahi Baigana',
    nativeName: 'Odia Kanika & Dahi Baigana',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Festive',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 25,
    soakHours: 0.5,
    proteinGrams: 7,
    summary:
      'Fragrant saffron-and-clove sweetened Odia pulao paired with silky mustard-tempered yogurt eggplant curry.',
    heritageNote:
      'No Odia wedding or temple festival feels complete without sweet golden kanika meeting the cool tangy bite of dahi baigana.',
    accentHue: 'emerald',
    pairings: ['Odia dalma', 'Papad'],
    prepAlert: 'Soak fragrant short-grain gobindobhog or basmati rice 30 min.',
    ingredients: [
      { name: 'Basmati rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Baby purple brinjals (eggplant)', quantity: 350, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Thick plain yogurt (curd)', quantity: 1.5, unit: 'cups', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Cashew nuts (whole)', quantity: 0.2, unit: 'cup', aisle: 'Pantry & Accompaniments' },
      { name: 'Golden raisins', quantity: 2, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Sugar / jaggery', quantity: 2.5, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Mustard seeds', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ghee', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Cook fragrant sweet kanika rice',
        instruction:
          'Sauté cinnamon, cardamom, cloves, bay leaf, cashews, and raisins in ghee. Fold in soaked rice with turmeric and hot water; simmer covered until fluffy, finishing with gentle sugar.',
        durationMinutes: 18,
      },
      {
        title: 'Assemble tangy dahi baigana',
        instruction:
          'Fry salted eggplant slices golden, cool gently, fold into whisked spiced yogurt, and finish with mustard seeds, cumin, red chili, and curry leaf tadka.',
        durationMinutes: 12,
      },
    ],
  },
  {
    id: 'odisha-bara-ghuguni',
    title: 'Cuttack Bara & Ghuguni',
    nativeName: 'Biri Bara & Ghuguni',
    tradition: 'East Indian',
    region: 'Odisha',
    mealTypes: ['breakfast'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 25,
    soakHours: 5,
    proteinGrams: 14,
    summary:
      'Crisp golden urad-dal lentil fritters served hot in a bowl of spiced yellow-pea ghuguni with fresh minced onion and coriander.',
    heritageNote:
      'The iconic morning street breakfast of Cuttack—airy whipped urad batter keeps the baras crunchy outside and cloud-soft inside.',
    accentHue: 'amber',
    pairings: ['Minced onion & chili', 'Mint-coriander chutney'],
    prepAlert: 'Soak whole urad dal 5 hrs and yellow peas 8 hrs overnight.',
    ingredients: [
      { name: 'Whole skinned urad dal', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Dried yellow peas (matar)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Red onions', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ginger', quantity: 1, unit: 'inch', aisle: 'Fresh Produce & Greens' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Neutral cooking oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Whip airy urad batter & fry baras',
        instruction:
          'Grind soaked urad dal fluffy with minimal water; whip with cumin, ginger, green chili, curry leaves, and salt until a drop floats. Fry crisp golden discs.',
        durationMinutes: 16,
      },
      {
        title: 'Serve over hot ghuguni',
        instruction:
          'Top warm baras generously with spiced yellow pea ghuguni, crisp minced onions, roasted cumin powder, and coriander.',
        durationMinutes: 5,
      },
    ],
  },

  // ================= ANDHRA PRADESH =================
  {
    id: 'andhra-gongura-pulusu',
    title: 'Gongura Pachadi & Bendakaya Pulusu',
    nativeName: 'Andhra Gongura & Pulusu',
    tradition: 'South Indian',
    region: 'Andhra Pradesh',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Traditional Veg',
    spiceLevel: 3,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 25,
    soakHours: 0,
    proteinGrams: 7,
    summary:
      'Andhra’s proudest meal: tangy ruby sorrel-leaf gongura chutney crowned with hot ghee over steaming rice beside sweet-sour okra pulusu curry.',
    heritageNote:
      'Known simply as "Andhra Mata," sour hibiscus-family gongura leaves pounded with toasted fenugreek and Guntur chilies define coastal Telugu dining.',
    imageUrl: '/src/assets/images/dish_andhra_pulusu_1798829334317.jpg',
    accentHue: 'emerald',
    pairings: ['Steamed sona masoori rice', 'Golden ghee', 'Crispy appadam'],
    ingredients: [
      { name: 'Sorrel leaves (gongura)', quantity: 2, unit: 'bunches', aisle: 'Fresh Produce & Greens' },
      { name: 'Fresh okra (bhindi)', quantity: 350, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Sambar onions (shallots)', quantity: 150, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Tamarind pulp', quantity: 2, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Dried Guntur red chilies', quantity: 8, unit: 'pcs', aisle: 'Spices & Tempering' },
      { name: 'Fenugreek seeds (methi)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Coriander seeds', quantity: 1, unit: 'tbsp', aisle: 'Spices & Tempering' },
      { name: 'Garlic cloves', quantity: 6, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Gingelly (sesame) oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Ghee', quantity: 2, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Pound fiery gongura pachadi',
        instruction:
          'Dry-roast fenugreek, coriander seeds, and Guntur chilies; grind coarse with garlic. Wilt washed gongura leaves in sesame oil until jammy, then pound together with salt and temper with curry leaves.',
        durationMinutes: 14,
      },
      {
        title: 'Simmer tangy bendakaya pulusu',
        instruction:
          'Sauté whole shallots and dry okra coins in sesame oil. Pour tamarind extract, turmeric, chili powder, and a hint of jaggery; simmer glossy until okra absorbs every note.',
        durationMinutes: 16,
      },
    ],
  },
  {
    id: 'andhra-tomato-pappu',
    title: 'Andhra Tomato Pappu & Ghee',
    nativeName: 'Tomato Pappu & Avakaya',
    tradition: 'South Indian',
    region: 'Andhra Pradesh',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 10,
    cookMinutes: 20,
    soakHours: 0,
    proteinGrams: 13,
    summary:
      'Thick, tangy everyday Andhra lentil curry cooked soft with ripe tomatoes, green chilies, garlic, and fiery red chili ghee tempering.',
    heritageNote:
      'Every Telugu household pairs steaming mudda-thick tomato pappu with a spoon of melted cow ghee, spicy avakaya mango pickle, and crisp appadam.',
    accentHue: 'amber',
    pairings: ['Steamed white rice', 'Avakaya mango pickle', 'Crispy appadam'],
    ingredients: [
      { name: 'Toor dal (split pigeon peas)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Ripe tomatoes', quantity: 4, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Green chilies', quantity: 4, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Garlic cloves', quantity: 6, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Tamarind pulp', quantity: 1, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Mustard seeds', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ghee', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Sona masoori rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
    ],
    steps: [
      {
        title: 'Cook thick tomato dal',
        instruction:
          'Pressure cook washed toor dal, chopped tomatoes, green chilies, turmeric, and a small dab of tamarind until buttery soft; mash thick with sea salt.',
        durationMinutes: 15,
      },
      {
        title: 'Finish with golden garlic tadka',
        instruction:
          'Crackle mustard, cumin, crushed garlic until golden brown, dried red chilies, hing, and curry leaves in warm ghee. Pour straight over the pappu.',
        durationMinutes: 4,
      },
    ],
  },
  {
    id: 'andhra-punugulu',
    title: 'Vijayawada Punugulu & Ginger Chutney',
    nativeName: 'Punugulu & Allam Pachadi',
    tradition: 'South Indian',
    region: 'Andhra Pradesh',
    mealTypes: ['breakfast'],
    dietaryStyle: 'Traditional Veg',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 15,
    soakHours: 0,
    proteinGrams: 8,
    summary:
      'Golden crisp bite-sized fermented dosa-batter fritters dotted with onions, cumin, and curry leaves, dipped into sweet-fiery peanut-ginger chutney.',
    heritageNote:
      'The ultimate evening & breakfast snack along Vijayawada’s Besant Road—best cooked crisp with slightly tangy day-old idli/dosa batter.',
    accentHue: 'amber',
    pairings: ['Peanut chutney', 'Allam ginger chutney', 'Filter coffee'],
    ingredients: [
      { name: 'Fermented idli/dosa batter', quantity: 2.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Red onions', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Green chilies', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Roasted peanuts', quantity: 0.33, unit: 'cup', aisle: 'Pantry & Accompaniments' },
      { name: 'Ginger', quantity: 1.5, unit: 'inch', aisle: 'Fresh Produce & Greens' },
      { name: 'Neutral cooking oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Fold aromatic batter',
        instruction:
          'Stir finely minced onions, green chilies, cumin seeds, chopped curry leaves, and a pinch of rice flour into thick fermented batter for extra crunch.',
        durationMinutes: 5,
      },
      {
        title: 'Drop golden crisp punugulu',
        instruction:
          'Pinch spoonfuls cleanly into shimmering medium-hot oil and fry until evenly crisp and chestnut golden. Serve immediately with spiced ginger-peanut chutney.',
        durationMinutes: 10,
      },
    ],
  },
  {
    id: 'andhra-ulava-charu',
    title: 'Ulava Charu & Bendakaya Vepudu',
    nativeName: 'Horse Gram Soup & Okra Fry',
    tradition: 'South Indian',
    region: 'Andhra Pradesh',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 40,
    soakHours: 8,
    proteinGrams: 14,
    summary:
      'Velvety earthy horse-gram broth reduced slow with tamarind, cumin, and curry leaves—served classically over hot rice with crisp okra fry and fresh cream/curd.',
    heritageNote:
      'A royal heirloom recipe from Nellore and Guntur feasts—deeply mineral-rich and comforting on cool nights.',
    accentHue: 'slate',
    pairings: ['Steamed rice', 'Thick plain yogurt', 'Okra vepudu'],
    prepAlert: 'Soak whole horse gram (ulavalu) 8 hrs overnight before slow simmering.',
    ingredients: [
      { name: 'Whole horse gram (ulavalu)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Tamarind pulp', quantity: 2, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Fresh okra (bhindi)', quantity: 250, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Garlic cloves', quantity: 6, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Gingelly (sesame) oil', quantity: 2.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Sona masoori rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
    ],
    steps: [
      {
        title: 'Reduce earthy horse-gram broth',
        instruction:
          'Pressure cook soaked horse gram soft; strain dark nutrient-rich liquid and mash 3 tbsp beans into it to give silky body.',
        durationMinutes: 28,
      },
      {
        title: 'Simmer with tamarind & tadka',
        instruction:
          'Boil reduced broth with tamarind extract, salt, and roasted cumin until glossy. Finish with crisp garlic-curry leaf tempering and serve alongside crispy pan-seared okra.',
        durationMinutes: 14,
      },
    ],
  },

  // ================= TELANGANA =================
  {
    id: 'telangana-sarva-pindi',
    title: 'Telangana Sarva Pindi',
    nativeName: 'Tappala Chekka',
    tradition: 'South Indian',
    region: 'Telangana',
    mealTypes: ['breakfast', 'dinner'],
    dietaryStyle: 'Traditional Veg',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 20,
    soakHours: 1,
    proteinGrams: 10,
    summary:
      'Crisp savory rice-flour skillet flatbread hand-pressed with roasted peanuts, soaked chana dal, white sesame seeds, bottle gourd, green chilies, and curry leaves.',
    heritageNote:
      'A signature heritage dish of Warangal, Karimnagar, and Hyderabad homes—pressing tiny oil dimples into the disc cooks every peanut and lentil crisp.',
    imageUrl: '/src/assets/images/dish_telangana_sarva_pindi_1798829334196.jpg',
    accentHue: 'amber',
    pairings: ['Red chili-peanut chutney', 'Spiced buttermilk'],
    prepAlert: 'Soak chana dal 1 hr before kneading into the rice flour dough.',
    ingredients: [
      { name: 'Rice flour (fine)', quantity: 2, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Chana dal', quantity: 0.33, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Roasted peanuts', quantity: 0.5, unit: 'cup', aisle: 'Pantry & Accompaniments' },
      { name: 'White sesame seeds', quantity: 3, unit: 'tbsp', aisle: 'Spices & Tempering' },
      { name: 'Red onions', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Green chilies', quantity: 4, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Neutral cooking oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Knead studded rice dough',
        instruction:
          'Mix rice flour, drained soaked chana dal, crushed roasted peanuts, sesame seeds, cumin, minced onions, green chili, curry leaves, and salt with warm water into a pliable soft dough.',
        durationMinutes: 10,
      },
      {
        title: 'Hand-press & crisp covered',
        instruction:
          'Pat dough thin directly onto a greased heavy skillet, press 4–5 small dimples with a fingertip and drizzle oil inside. Cover on medium-low flame until blistered golden crisp underneath.',
        durationMinutes: 10,
      },
    ],
  },
  {
    id: 'telangana-baghara-baingan',
    title: 'Baghara Baingan & Jowar Roti',
    nativeName: 'Hyderabadi Baghara Baingan',
    tradition: 'South Indian',
    region: 'Telangana',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Festive',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 25,
    cookMinutes: 30,
    soakHours: 0,
    proteinGrams: 11,
    summary:
      'Baby purple eggplants slow-braised in a luscious royal Telangana curry of toasted white sesame, roasted peanuts, dry coconut, fenugreek, and tangy tamarind.',
    heritageNote:
      'The legendary crown companion to Hyderabadi biryani and earthy sorghum rotis—richly nutty, glossy, and deeply aromatic with nigella and fenugreek.',
    accentHue: 'forest',
    pairings: ['Hyderabadi biryani', 'Jowar roti', 'Steamed rice'],
    ingredients: [
      { name: 'Baby purple brinjals (eggplant)', quantity: 500, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'White sesame seeds', quantity: 3, unit: 'tbsp', aisle: 'Spices & Tempering' },
      { name: 'Roasted peanuts', quantity: 0.33, unit: 'cup', aisle: 'Pantry & Accompaniments' },
      { name: 'Dry coconut (copra)', quantity: 0.33, unit: 'cup', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Tamarind pulp', quantity: 2, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Fenugreek seeds (methi)', quantity: 0.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Nigella seeds (kalonji)', quantity: 0.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Ginger-garlic paste', quantity: 1, unit: 'tbsp', aisle: 'Fresh Produce & Greens' },
      { name: 'Jowar (sorghum) flour', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
    ],
    steps: [
      {
        title: 'Roast & grind nutty masala',
        instruction:
          'Dry-roast sesame, peanuts, copra, cumin, and coriander seeds golden. Grind velvety smooth with water.',
        durationMinutes: 8,
      },
      {
        title: 'Slow-braise glossy eggplants',
        instruction:
          'Pan-sear slit brinjals until tender and remove. Temper fenugreek, kalonji, cumin, and curry leaves; cook ginger-garlic and nutty paste until oil separates, pour tamarind extract, nestle brinjals back in, and simmer low.',
        durationMinutes: 22,
      },
    ],
  },
  {
    id: 'telangana-jonna-rotte-pappu',
    title: 'Jonna Rotte & Puntikura Pappu',
    nativeName: 'Sorghum Flatbread & Sorrel Dal',
    tradition: 'South Indian',
    region: 'Telangana',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 25,
    soakHours: 0,
    proteinGrams: 14,
    summary:
      'Wholesome gluten-free hand-patted sorghum rotis served warm beside tangy Telangana sorrel-leaf (puntikura) and yellow lentil curry.',
    heritageNote:
      'A classic everyday staple across rural Telangana—earthy, fiber-rich jowar rotis scoop bright sour lentil greens seamlessly.',
    accentHue: 'emerald',
    pairings: ['Raw onion & green chili', 'Fresh curd'],
    ingredients: [
      { name: 'Jowar (sorghum) flour', quantity: 2, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Toor dal (split pigeon peas)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Sorrel leaves (gongura)', quantity: 1.5, unit: 'bunches', aisle: 'Fresh Produce & Greens' },
      { name: 'Garlic cloves', quantity: 6, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Green chilies', quantity: 4, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Gingelly (sesame) oil', quantity: 2, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Cumin seeds (jeera)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
    ],
    steps: [
      {
        title: 'Simmer tangy puntikura pappu',
        instruction:
          'Pressure cook toor dal, washed sorrel leaves, green chilies, and turmeric soft. Whisk lightly and top with garlic-cumin-curry leaf tadka.',
        durationMinutes: 18,
      },
      {
        title: 'Pat & blister warm jonna rotte',
        instruction:
          'Knead jowar flour with boiling salted water until supple, pat thin rounds cleanly, and cook on a hot tawa dabbing lightly with a damp cloth so edges puff soft.',
        durationMinutes: 12,
      },
    ],
  },
  {
    id: 'telangana-pachi-pulusu',
    title: 'Telangana Pachi Pulusu & Rice',
    nativeName: 'Raw Tamarind Rasam',
    tradition: 'South Indian',
    region: 'Telangana',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 12,
    cookMinutes: 5,
    soakHours: 0,
    proteinGrams: 4,
    summary:
      'Cooling smoky-tangy unheated tamarind rasam scented with flame-charred green chilies, crushed raw shallots, jaggery, and sizzling curry-leaf tempering.',
    heritageNote:
      'Ready in 15 minutes with almost no stovetop heat—a nostalgic Telangana summer lifesaver served over piping hot rice and ghee dal.',
    accentHue: 'emerald',
    pairings: ['Steamed rice & ghee', 'Plain mudda pappu', 'Appadam'],
    ingredients: [
      { name: 'Tamarind pulp', quantity: 2.5, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Sambar onions (shallots)', quantity: 120, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Green chilies', quantity: 4, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Jaggery (grated)', quantity: 1, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Coriander leaves', quantity: 0.5, unit: 'bunch', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Gingelly (sesame) oil', quantity: 1.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Char chilies & hand-mash',
        instruction:
          'Blister green chilies directly over flame until smoky. Hand-crush with raw chopped shallots, salt, jaggery, and coriander into diluted cool tamarind water.',
        durationMinutes: 8,
      },
      {
        title: 'Finish with crisp tadka',
        instruction:
          'Sizzle mustard, cumin, dried red chili, and curry leaves in warm sesame oil and pour over the chilled tangy rasam.',
        durationMinutes: 3,
      },
    ],
  },

  // ================= TAMIL NADU ADDITIONS =================
  {
    id: 'tamil-kothu-parotta',
    title: 'Madurai Kothu Parotta & Veg Salna',
    nativeName: 'Madurai Veg Kothu & Salna',
    tradition: 'South Indian',
    region: 'Tamil Nadu',
    mealTypes: ['dinner'],
    isCurry: true,
    dietaryStyle: 'Festive',
    spiceLevel: 3,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 25,
    soakHours: 0,
    proteinGrams: 10,
    summary:
      'Flaky golden parottas chopped rhythmically on a cast-iron griddle with aromatic Madurai vegetable salna curry, onions, green chilies, and fragrant curry leaves.',
    heritageNote:
      'The unmistakable metallic chime of two tumblers tossing kothu parotta echoes through Madurai every evening—rich, fiery, and irresistibly comforting.',
    imageUrl: '/src/assets/images/dish_tamil_chettinad_feast_1798829333722.jpg',
    accentHue: 'amber',
    pairings: ['Cooling onion-mint raita', 'Fresh lime wedge'],
    ingredients: [
      { name: 'Flaky parotta flatbreads', quantity: 6, unit: 'pcs', aisle: 'Pantry & Accompaniments' },
      { name: 'Potatoes (medium)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Carrots', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Green peas', quantity: 0.5, unit: 'cup', aisle: 'Fresh Produce & Greens' },
      { name: 'Red onions', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ripe tomatoes', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Fresh grated coconut', quantity: 0.5, unit: 'cup', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Fennel seeds (saunf)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 3, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Neutral cooking oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Simmer aromatic Madurai veg salna',
        instruction:
          'Grind grated coconut, fennel, cashews, and cinnamon silky. Braise onions, tomatoes, ginger-garlic, and mixed vegetables in spiced oil, stir in coconut paste, and simmer into glossy gravy.',
        durationMinutes: 18,
      },
      {
        title: 'Chop & sear crisp kothu parotta',
        instruction:
          'Shred warm flaky parottas into ribbons. Sauté onions, green chilies, tomatoes, and curry leaves briskly, toss parottas in, ladle generous salna curry, and chop-sear until lightly toasted and juicy.',
        durationMinutes: 10,
      },
    ],
  },
  {
    id: 'tamil-rava-dosa',
    title: 'Crispy Rava Dosa & Kara Chutney',
    nativeName: 'Rava Dosai & Vengaya Chutney',
    tradition: 'South Indian',
    region: 'Tamil Nadu',
    mealTypes: ['breakfast', 'dinner'],
    dietaryStyle: 'Traditional Veg',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 20,
    soakHours: 0,
    proteinGrams: 7,
    summary:
      'Paper-thin golden lacy instant semolina-rice crepes studded with black peppercorns, cumin, ginger, and crisp shallots beside fiery red onion chutney.',
    heritageNote:
      'Zero fermentation required—resting the thin watery batter just 20 minutes produces breathtaking crisp lace edges on a seasoned iron tawa.',
    accentHue: 'amber',
    pairings: ['Kara red chutney', 'Fresh coconut chutney'],
    ingredients: [
      { name: 'Semolina (sooji / rava)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Rice flour (fine)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'All-purpose flour (maida)', quantity: 0.25, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Sambar onions (shallots)', quantity: 100, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Whole black peppercorns', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Cumin seeds (jeera)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ghee', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Whisk watery lace batter',
        instruction:
          'Combine rava, rice flour, maida, salt, cumin, peppercorns, ginger, green chili, curry leaves, and 4 cups water; rest 20 minutes so semolina blooms.',
        durationMinutes: 6,
      },
      {
        title: 'Pour from height for lacework',
        instruction:
          'Scatter shallots over a piping-hot tawa, swirl watery batter from the outer rim inward leaving delicate gaps, drizzle ghee, and cook crisp until deep golden brown.',
        durationMinutes: 10,
      },
    ],
  },
  {
    id: 'tamil-arisi-paruppu',
    title: 'Kongunadu Arisi Paruppu Sadam',
    nativeName: 'Coimbatore Dal Rice',
    tradition: 'South Indian',
    region: 'Tamil Nadu',
    mealTypes: ['lunch', 'dinner'],
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 10,
    cookMinutes: 25,
    soakHours: 0.5,
    proteinGrams: 11,
    summary:
      'Soul-warming single-pot Coimbatore rice and toor dal simmered with whole pearl shallots, crushed garlic, cumin, pepper, and generous ghee.',
    heritageNote:
      'The ultimate effortless weekday comfort meal across western Tamil Nadu—ready in 30 minutes with just one pressure cooker.',
    accentHue: 'amber',
    pairings: ['Golden cow ghee', 'Potato roast', 'Pickle'],
    prepAlert: 'Soak ponni rice and toor dal together 30 min.',
    ingredients: [
      { name: 'Ponni raw rice', quantity: 1.25, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Toor dal (split pigeon peas)', quantity: 0.5, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Sambar onions (shallots)', quantity: 150, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Garlic cloves', quantity: 8, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Ripe tomatoes', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Cumin seeds (jeera)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Whole black peppercorns', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Ghee', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Temper shallots & garlic directly in pot',
        instruction:
          'Sauté mustard, cumin, peppercorns, dried red chili, curry leaves, shallots, garlic, and tomatoes in warm ghee inside the pressure cooker.',
        durationMinutes: 8,
      },
      {
        title: 'Pressure cook soft & fragrant',
        instruction:
          'Fold in soaked rice and dal with turmeric, salt, and water; cook until tender and nutty, drizzle extra ghee, and serve piping hot.',
        durationMinutes: 16,
      },
    ],
  },
  {
    id: 'tamil-kuzhi-paniyaram',
    title: 'Kara Kuzhi Paniyaram',
    nativeName: 'Chettinad Paniyaram',
    tradition: 'South Indian',
    region: 'Tamil Nadu',
    mealTypes: ['breakfast', 'dinner'],
    dietaryStyle: 'Traditional Veg',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 15,
    soakHours: 0,
    proteinGrams: 8,
    summary:
      'Crisp golden spherical rice-lentil dumplings speckled with mustard-tempered shallots, toasted chana dal, curry leaves, and fresh grated coconut.',
    heritageNote:
      'Cast-iron paniyaram moulds transform everyday idli batter into addictive crunchy pillows served with fiery red tomato-garlic kara chutney.',
    accentHue: 'emerald',
    pairings: ['Tomato-garlic kara chutney', 'Coconut chutney'],
    ingredients: [
      { name: 'Fermented idli/dosa batter', quantity: 2.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Sambar onions (shallots)', quantity: 100, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Chana dal', quantity: 2, unit: 'tbsp', aisle: 'Lentils, Rice & Flours' },
      { name: 'Green chilies', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Mustard seeds', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Curry leaves', quantity: 2, unit: 'sprigs', aisle: 'Fresh Produce & Greens' },
      { name: 'Gingelly (sesame) oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Temper crunchy mix-ins',
        instruction:
          'Sauté mustard, chana dal until golden, minced shallots, green chili, and curry leaves. Fold cool into fermented batter.',
        durationMinutes: 6,
      },
      {
        title: 'Crisp inside cast-iron paniyaram pan',
        instruction:
          'Brush cavities with sesame oil, fill three-quarters full, cover 2 minutes, flip neatly with a skewer, and crisp until evenly golden spheres.',
        durationMinutes: 9,
      },
    ],
  },

  // ================= REMAINING INDIAN STATES =================
  {
    id: 'bihar-litti-chokha',
    title: 'Bihari Litti Chokha',
    nativeName: 'Sattu Litti & Baingan Chokha',
    tradition: 'East Indian',
    region: 'Bihar & Jharkhand',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'High Protein',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 25,
    cookMinutes: 35,
    soakHours: 0,
    proteinGrams: 15,
    summary:
      'Smoky baked whole-wheat spheres stuffed with spiced roasted gram flour (sattu), mustard oil, and pickle masala, paired with flame-charred eggplant-tomato chokha.',
    heritageNote:
      'The culinary pride of Bihar and Jharkhand—dunking cracked warm littis directly into pure desi ghee elevates the nutty sattu filling unmistakably.',
    accentHue: 'amber',
    pairings: ['Green coriander chutney', 'Raw onion rings'],
    ingredients: [
      { name: 'Whole wheat flour (atta)', quantity: 2.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Roasted gram flour (sattu)', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Large globe eggplant (baingan)', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Ripe tomatoes', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Potatoes (medium)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Mustard oil', quantity: 3, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Carom seeds (ajwain)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Nigella seeds (kalonji)', quantity: 0.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Ghee', quantity: 4, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
    ],
    steps: [
      {
        title: 'Stuff & bake golden littis',
        instruction:
          'Season sattu with ajwain, kalonji, minced garlic, ginger, mustard oil, mango pickle masala, and lemon juice. Seal inside firm whole-wheat dough balls and bake at 375°F until crisp-brown.',
        durationMinutes: 28,
      },
      {
        title: 'Mash smoky chokha',
        instruction:
          'Flame-roast eggplant and tomatoes until blistered, peel clean, and mash with boiled potato, raw mustard oil, green chili, garlic, onion, and coriander.',
        durationMinutes: 12,
      },
    ],
  },
  {
    id: 'assam-khar-masoor',
    title: 'Assamese Masoor Dal & Aloo Pitika',
    nativeName: 'Masor Dali & Aloo Pitika',
    tradition: 'East Indian',
    region: 'Assam & Northeast',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 10,
    cookMinutes: 20,
    soakHours: 0,
    proteinGrams: 12,
    summary:
      'Delicate silky pink lentil dal tempered with pungent mustard oil and panch phoron beside warm mashed potato pitika folded with raw shallots and coriander.',
    heritageNote:
      'Northeast Indian home cooking prizes purity and clean garden aroma—minimal turmeric, fresh green chilies, and fragrant raw mustard oil.',
    accentHue: 'forest',
    pairings: ['Steamed sticky Joha/white rice', 'Lime wedge'],
    ingredients: [
      { name: 'Red lentils (masoor dal)', quantity: 1, unit: 'cup', aisle: 'Lentils, Rice & Flours' },
      { name: 'Potatoes (medium)', quantity: 4, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Red onions', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Panch phoron (5-spice blend)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Mustard oil', quantity: 2.5, unit: 'tbsp', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Green chilies', quantity: 3, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Coriander leaves', quantity: 0.5, unit: 'bunch', aisle: 'Fresh Produce & Greens' },
      { name: 'Raw white rice', quantity: 1.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
    ],
    steps: [
      {
        title: 'Simmer velvety masoor dal',
        instruction:
          'Boil washed red lentils gently with turmeric and salt until creamy. Crackle panch phoron and green chilies in mustard oil and pour over.',
        durationMinutes: 18,
      },
      {
        title: 'Mash fragrant aloo pitika',
        instruction:
          'Mash hot boiled potatoes with crisp minced onion, fresh coriander, green chili, salt, and a generous drizzle of fragrant raw mustard oil.',
        durationMinutes: 6,
      },
    ],
  },
  {
    id: 'goa-veg-xacuti',
    title: 'Goan Vegetable Xacuti',
    nativeName: 'Veg Xacuti Curry & Poi',
    tradition: 'West Indian',
    region: 'Goa',
    mealTypes: ['lunch', 'dinner'],
    isCurry: true,
    dietaryStyle: 'Festive',
    spiceLevel: 2,
    baseServings: 4,
    prepMinutes: 20,
    cookMinutes: 30,
    soakHours: 0,
    proteinGrams: 7,
    summary:
      'Complex coastal Goan curry rich with deeply toasted grated coconut, poppy seeds, star anise, nutmeg, Kashmiri chilies, and tamarind tang.',
    heritageNote:
      'Slow-toasting grated coconut alongside whole coastal spices builds layered mahogany warmth unique to Konkan and Goan kitchens.',
    accentHue: 'amber',
    pairings: ['Goan poi bread', 'Steamed rice'],
    ingredients: [
      { name: 'Fresh grated coconut', quantity: 1, unit: 'cup', aisle: 'Coconut, Dairy & Fats' },
      { name: 'Potatoes (medium)', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Carrots', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
      { name: 'Cauliflower florets', quantity: 200, unit: 'g', aisle: 'Fresh Produce & Greens' },
      { name: 'Green peas', quantity: 0.5, unit: 'cup', aisle: 'Fresh Produce & Greens' },
      { name: 'Dried Kashmiri red chilies', quantity: 5, unit: 'pcs', aisle: 'Spices & Tempering' },
      { name: 'Fennel seeds (saunf)', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Cinnamon stick', quantity: 1, unit: 'inch', aisle: 'Spices & Tempering' },
      { name: 'Tamarind pulp', quantity: 1.5, unit: 'tbsp', aisle: 'Pantry & Accompaniments' },
      { name: 'Red onions', quantity: 2, unit: 'pcs', aisle: 'Fresh Produce & Greens' },
    ],
    steps: [
      {
        title: 'Toast dark xacuti spice blend',
        instruction:
          'Dry-roast grated coconut deeply brown with fennel, cinnamon, star anise, cloves, coriander seeds, and Kashmiri chilies; blend velvety with warm water.',
        durationMinutes: 10,
      },
      {
        title: 'Braise coastal vegetables',
        instruction:
          'Sauté onions golden, simmer vegetables tender in water and tamarind, then fold toasted xacuti paste through until thick, dark, and perfumed.',
        durationMinutes: 20,
      },
    ],
  },
  {
    id: 'mp-indori-poha',
    title: 'Indori Steamed Poha & Jeeravan',
    nativeName: 'Malwa Poha & Sev',
    tradition: 'North Indian',
    region: 'Madhya Pradesh',
    mealTypes: ['breakfast'],
    dietaryStyle: 'Light & Satvik',
    spiceLevel: 1,
    baseServings: 4,
    prepMinutes: 10,
    cookMinutes: 15,
    soakHours: 0,
    proteinGrams: 5,
    summary:
      'Feather-light steamed flattened rice scented with sweet fennel seeds, dusted with tangy jeeravan spice blend, crisp Ratlami sev, pomegranate jewels, and raw onion.',
    heritageNote:
      'Unlike pan-fried Maharashtrian poha, Indore steams soaked flakes gently over simmering water for airy cloud-like fluffiness.',
    accentHue: 'amber',
    pairings: ['Ratlami sev', 'Fresh lime & jalebi'],
    ingredients: [
      { name: 'Thick flattened rice (poha)', quantity: 2.5, unit: 'cups', aisle: 'Lentils, Rice & Flours' },
      { name: 'Fennel seeds (saunf)', quantity: 1.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Mustard seeds', quantity: 1, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Turmeric powder', quantity: 0.5, unit: 'tsp', aisle: 'Spices & Tempering' },
      { name: 'Crunchy farsan mix', quantity: 0.75, unit: 'cup', aisle: 'Pantry & Accompaniments' },
      { name: 'Red onions', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Lemons', quantity: 1, unit: 'pc', aisle: 'Fresh Produce & Greens' },
      { name: 'Coriander leaves', quantity: 0.5, unit: 'bunch', aisle: 'Fresh Produce & Greens' },
    ],
    steps: [
      {
        title: 'Steam hydrated fennel poha',
        instruction:
          'Rinse thick poha cleanly, toss with turmeric, a whisper of sugar, salt, and sweet fennel tempering, then steam softly over boiling water 6 minutes.',
        durationMinutes: 10,
      },
      {
        title: 'Top bright & crunchy',
        instruction:
          'Squeeze fresh lemon, scatter finely diced raw onion, coriander, crunchy sev, and jeeravan/chaat masala right before serving.',
        durationMinutes: 4,
      },
    ],
  },
];
