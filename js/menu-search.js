/**
 * Shared Cross-Category Search & Master Dish Catalog for The Flavour Lounge
 * Enables searching all dishes across Desi (Biryani & Karahi), Rice & Curry,
 * Tandoor Breads, Sides & Add-ons, and Chinese Cuisine from any menu page.
 */
(function (global) {
  'use strict';

  var FALLBACK_IMAGE = '../images/Wajeeha 3304/Karachi Biryani.png';

  var ALL_DISHES = [
    // Biryani Bazaar (8)
    { id: 'biryani-karachi', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Karachi Biryani', price: 650, rating: '4.9', description: 'Bold Karachi-style layered chicken biryani with tender potatoes, saffron, and whole spices.', image: '../images/Wajeeha 3304/Karachi Biryani.png', alt: 'Steaming plate of Karachi Biryani with spiced chicken and golden potatoes' },
    { id: 'biryani-sindhi', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Sindhi Biryani', price: 690, rating: '4.8', description: 'Tangy and aromatic Sindhi feast featuring green chillies, dried plums, fresh mint, and rich gravy.', image: '../images/Wajeeha 3304/Sindhi Biryani.png', alt: 'Vibrant Sindhi Biryani garnished with mint leaves and green chillies' },
    { id: 'biryani-hyderabadi', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Hyderabadi Biryani', price: 720, rating: '4.8', description: 'Royal dum biryani marinated in spiced yogurt, kewra water, saffron strands, and crispy onions.', image: '../images/Wajeeha 3304/Hyderabadi Biryani.jpg', alt: 'Hyderabadi Biryani topped with crispy fried onions and fresh herbs' },
    { id: 'biryani-lucknowi', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Lucknowi Biryani', price: 740, rating: '4.8', description: 'Delicate Awadhi-style basmati rice infused with slow-simmered yakhni broth and cardamom.', image: '../images/Wajeeha 3304/Lucknowi Biryani.png', alt: 'Fragrant Lucknowi Biryani cooked in delicate spiced yakhni stock' },
    { id: 'biryani-afghani', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Afghani Biryani', price: 750, rating: '4.8', description: 'Long-grain rice layered with tender meat, sweet caramelized raisins, and julienned carrots.', image: '../images/Wajeeha 3304/Afghani BIryani.jpg', alt: 'Afghani Biryani garnished with sweet raisins and sautéed carrots' },
    { id: 'biryani-beef', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Beef Biryani', price: 780, rating: '4.9', description: 'Slow-braised beef morsels steamed under aromatic saffron basmati rice with roasted garam masala.', image: '../images/Wajeeha 3304/Beef Biryani.png', alt: 'Beef Biryani served hot with tender spiced beef chunks' },
    { id: 'biryani-matka', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Matka Biryani', price: 850, rating: '4.9', description: 'Sealed and slow-steamed in a traditional clay pot to lock in smoky dum flavour.', image: '../images/Wajeeha 3304/Matka Biryani.webp', alt: 'Matka Biryani served straight from a sealed earthen clay pot' },
    { id: 'biryani-mutton-bbq', category: 'biryani', categoryLabel: 'Biryani', sectionLabel: 'Biryani Bazaar', name: 'Mutton BBQ Biryani', price: 990, rating: '5.0', description: 'Charcoal-grilled smoky mutton tikka layered over spiced saffron biryani rice.', image: '../images/Wajeeha 3304/Mutton BBQ Biryani.png', alt: 'Mutton BBQ Biryani crowned with charcoal-grilled mutton pieces' },

    // Karahi Kingdom (9)
    { id: 'karahi-chicken', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Chicken Karahi', price: 1450, rating: '4.9', description: 'Classic Lahori iron-wok karahi simmered with ripe tomatoes, crushed coriander, and fresh ginger.', image: '../images/Wajeeha 3304/Chicken Karahi.jpg', alt: 'Sizzling Chicken Karahi garnished with ginger juliennes and green chillies' },
    { id: 'karahi-peshawari', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Chicken Peshawari Karahi', price: 1600, rating: '4.9', description: 'Rustic frontier-style chicken cooked on high flame with vine tomatoes, garlic, and black pepper.', image: '../images/Wajeeha 3304/Chicken Peshawari Karahi.jpg', alt: 'Chicken Peshawari Karahi with bright tomato masala and coriander' },
    { id: 'karahi-shinwari', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Chicken Shinwari Karahi', price: 1650, rating: '4.9', description: 'Khyber-style wok karahi celebrating pure tomato sweetness, pink salt, and cracked black pepper.', image: '../images/Wajeeha 3304/Chicken Shinwari Karahi.jpg', alt: 'Chicken Shinwari Karahi cooked with whole tomatoes and fresh chillies' },
    { id: 'karahi-handi', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Chicken Handi Karahi', price: 1550, rating: '4.8', description: 'Boneless chicken tenders slow-simmered in a creamy yogurt, butter, and roasted cumin gravy.', image: '../images/Wajeeha 3304/Chicken Handi Karahi.jpg', alt: 'Creamy Chicken Handi Karahi topped with fresh ginger and cilantro' },
    { id: 'karahi-makhni', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Makhni Karahi', price: 1750, rating: '4.9', description: 'Velvety butter-finished karahi infused with fenugreek leaves, cashews, and smooth dairy cream.', image: '../images/Wajeeha 3304/Makhni Karahi.jpg', alt: 'Golden Makhni Karahi finished with melted butter and cream' },
    { id: 'karahi-beef', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Beef Karahi', price: 1950, rating: '4.8', description: 'Fork-tender beef simmered in high-flame iron karahi with roasted whole spices and ginger.', image: '../images/Wajeeha 3304/Beef Karahi.jpg', alt: 'Beef Karahi served sizzling in a rich spiced tomato gravy' },
    { id: 'karahi-mutton', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Mutton Karahi', price: 2450, rating: '4.9', description: 'Fresh bone-in goat cuts braised with vine tomatoes, desi ghee, crushed cumin, and chillies.', image: '../images/Wajeeha 3304/Mutton Karahi.jpg', alt: 'Traditional Mutton Karahi garnished with sliced ginger and coriander' },
    { id: 'karahi-mutton-nalli', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Mutton Nalli Karahi', price: 2750, rating: '5.0', description: 'Succulent marrow-rich mutton shanks slow-cooked in a deeply spiced tomato reduction.', image: '../images/Wajeeha 3304/Mutton Nalli Karahi.jpg', alt: 'Mutton Nalli Karahi featuring marrow shanks in dark rich masala' },
    { id: 'karahi-namkeen-gosht', category: 'karahi', categoryLabel: 'Karahi', sectionLabel: 'Karahi Kingdom', name: 'Mutton Namkeen Gosht', price: 2550, rating: '4.9', description: 'Traditional Peshawari slow-roasted mutton seasoned gently with rock salt, garlic, and pepper.', image: '../images/Wajeeha 3304/Mutton Namkeen Gosht.jpg', alt: 'Mutton Namkeen Gosht roasted with rock salt and green chillies' },

    // Rice & Curry (6)
    { id: 'rc-1', category: 'rice-curry', categoryLabel: 'Rice & Curry', sectionLabel: 'Rice & Curry', name: 'Karachi Chicken Dum Biryani', price: 1150, rating: '4.9', description: 'Fragrant basmati rice layered with spiced chicken.', image: '../images/menu/rc-1.jpg', alt: 'Karachi Chicken Dum Biryani' },
    { id: 'rc-2', category: 'rice-curry', categoryLabel: 'Rice & Curry', sectionLabel: 'Rice & Curry', name: 'Shahi Mutton Kunna', price: 1950, rating: '4.9', description: 'Slow-cooked mutton in rich traditional gravy.', image: '../images/menu/rc-2.jpg', alt: 'Shahi Mutton Kunna' },
    { id: 'rc-3', category: 'rice-curry', categoryLabel: 'Rice & Curry', sectionLabel: 'Rice & Curry', name: 'Lahori Chicken Makhni Handi', price: 1650, rating: '4.8', description: 'Chicken cooked in creamy tomato butter gravy.', image: '../images/menu/rc-3.jpg', alt: 'Lahori Chicken Makhni Handi' },
    { id: 'rc-5', category: 'rice-curry', categoryLabel: 'Rice & Curry', sectionLabel: 'Rice & Curry', name: 'Peshawari Charsi Mutton Karahi', price: 2250, rating: '4.9', description: 'Traditional mutton karahi with tomatoes and ginger.', image: '../images/menu/rc-5.jpg', alt: 'Peshawari Charsi Mutton Karahi' },
    { id: 'rc-7', category: 'rice-curry', categoryLabel: 'Rice & Curry', sectionLabel: 'Rice & Curry', name: 'Special Daal Makhni', price: 850, rating: '4.8', description: 'Creamy black lentils slow-cooked with butter and traditional spices.', image: '../images/menu/rc-7.jpg', alt: 'Special Daal Makhni' },
    { id: 'rc-8', category: 'rice-curry', categoryLabel: 'Rice & Curry', sectionLabel: 'Rice & Curry', name: 'Traditional Daal Chawal', price: 550, rating: '4.9', description: 'Comforting spiced lentils served with steamed white rice.', image: '../images/menu/rc-8.jpg', alt: 'Traditional Daal Chawal' },

    // Tandoor Breads (6)
    { id: 'tb-1', category: 'tandoor-breads', categoryLabel: 'Tandoor', sectionLabel: 'Tandoor Breads', name: 'Roghni Sesame Naan', price: 140, rating: '4.9', description: 'Soft naan topped with butter and sesame seeds.', image: '../images/menu/tb-1.jpg', alt: 'Roghni Sesame Naan' },
    { id: 'tb-2', category: 'tandoor-breads', categoryLabel: 'Tandoor', sectionLabel: 'Tandoor Breads', name: 'Roasted Garlic & Coriander Naan', price: 180, rating: '4.9', description: 'Fresh naan with roasted garlic and coriander.', image: '../images/menu/tb-2.jpg', alt: 'Roasted Garlic & Coriander Naan' },
    { id: 'tb-3', category: 'tandoor-breads', categoryLabel: 'Tandoor', sectionLabel: 'Tandoor Breads', name: 'Peshawari Almond & Coconut Naan', price: 320, rating: '4.8', description: 'Sweet naan filled with nuts and coconut.', image: '../images/menu/tb-3.jpg', alt: 'Peshawari Almond & Coconut Naan' },
    { id: 'tb-4', category: 'tandoor-breads', categoryLabel: 'Tandoor', sectionLabel: 'Tandoor Breads', name: 'Spiced Keema Stuffed Naan', price: 450, rating: '4.9', description: 'Tandoori bread filled with spiced minced meat.', image: '../images/menu/tb-4.jpg', alt: 'Spiced Keema Stuffed Naan' },
    { id: 'tb-5', category: 'tandoor-breads', categoryLabel: 'Tandoor', sectionLabel: 'Tandoor Breads', name: 'Flaky Lachha Tandoori Paratha', price: 220, rating: '4.8', description: 'Crispy layered paratha prepared with ghee.', image: '../images/menu/tb-5.jpg', alt: 'Flaky Lachha Tandoori Paratha' },
    { id: 'tb-6', category: 'tandoor-breads', categoryLabel: 'Tandoor', sectionLabel: 'Tandoor Breads', name: 'Whole-Wheat Khamiri Roti', price: 90, rating: '4.7', description: 'Soft traditional whole-wheat tandoori roti.', image: '../images/menu/tb-6.jpg', alt: 'Whole-Wheat Khamiri Roti' },

    // Sides & Add-ons (6)
    { id: 'sa-1', category: 'sides-addons', categoryLabel: 'Sides & Add-ons', sectionLabel: 'Sides & Add-ons', name: 'Mint & Coriander Raita', price: 180, rating: '4.9', description: 'Chilled yogurt blended with fresh mint and coriander.', image: '../images/menu/sa-1.jpg', alt: 'Mint & Coriander Raita' },
    { id: 'sa-2', category: 'sides-addons', categoryLabel: 'Sides & Add-ons', sectionLabel: 'Sides & Add-ons', name: 'Tamarind & Plum Imli Chutney', price: 160, rating: '4.8', description: 'Sweet and tangy traditional tamarind chutney.', image: '../images/menu/sa-2.jpg', alt: 'Tamarind & Plum Imli Chutney' },
    { id: 'sa-3', category: 'sides-addons', categoryLabel: 'Sides & Add-ons', sectionLabel: 'Sides & Add-ons', name: 'Fresh Kachumber Garden Salad', price: 240, rating: '4.7', description: 'Fresh cucumber, tomatoes, onions and coriander.', image: '../images/menu/sa-3.jpg', alt: 'Fresh Kachumber Garden Salad' },
    { id: 'sa-4', category: 'sides-addons', categoryLabel: 'Sides & Add-ons', sectionLabel: 'Sides & Add-ons', name: 'Zeera & Crispy Boondi Raita', price: 210, rating: '4.8', description: 'Creamy yogurt topped with crunchy boondi and cumin.', image: '../images/menu/sa-4.jpg', alt: 'Zeera & Crispy Boondi Raita' },
    { id: 'sa-5', category: 'sides-addons', categoryLabel: 'Sides & Add-ons', sectionLabel: 'Sides & Add-ons', name: 'Loaded House Masala Fries', price: 420, rating: '4.9', description: 'Golden crispy fries tossed in special masala.', image: '../images/menu/sa-5.jpg', alt: 'Loaded House Masala Fries' },
    { id: 'sa-6', category: 'sides-addons', categoryLabel: 'Sides & Add-ons', sectionLabel: 'Sides & Add-ons', name: 'Crispy Vegetable Samosa Trio', price: 360, rating: '4.8', description: 'Crispy pastry filled with spiced potatoes and peas.', image: '../images/menu/sa-6.jpg', alt: 'Crispy Vegetable Samosa Trio' },

    // Chinese Cuisine — Noodle Dynasty (12)
    { id: 'chinese-chicken-chow-mein', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Chicken Chow Mein', price: 890, rating: '4.9', description: 'Wok-seared egg noodles tossed with tender chicken, crisp cabbage, carrots, and savoury soy seasoning.', image: '../images/Wajeeha 3304/Chicken Chow Mein.jpg', alt: 'Chicken Chow Mein stir-fried noodles with strips of chicken and crunchy vegetables' },
    { id: 'chinese-chicken-lo-mein', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Chicken Lo Mein', price: 920, rating: '4.8', description: 'Silky soft wheat noodles folded with marinated chicken slices, mushrooms, bok choy, and sesame oil.', image: '../images/Wajeeha 3304/chicken lo mein.jpg', alt: 'Soft glossy Chicken Lo Mein noodles coated in rich dark soy sauce' },
    { id: 'chinese-hakka-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Hakka Noodles', price: 820, rating: '4.8', description: 'Smoky high-flame stir-fried Hakka noodles with crunchy julienned veggies, white pepper, and light soy.', image: '../images/Wajeeha 3304/Hakka Noodles.jpg', alt: 'Street-style Hakka Noodles tossed with bell peppers, scallions, and soy' },
    { id: 'chinese-singapore-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Singapore Noodles', price: 950, rating: '4.8', description: 'Aromatic rice vermicelli stir-fried with turmeric curry spice, scrambled egg, chicken, and crisp veggies.', image: '../images/Wajeeha 3304/Singapore Noodles.jpg', alt: 'Golden curry-spiced Singapore Noodles with rice vermicelli and vegetables' },
    { id: 'chinese-chilli-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Chilli Noodles', price: 850, rating: '4.7', description: 'Springy noodles coated in fiery crushed red chilli paste, dark soy, and fragrant toasted sesame oil.', image: '../images/Wajeeha 3304/Chilli Noodles.jpg', alt: 'Spicy red Chilli Noodles topped with toasted sesame and scallions' },
    { id: 'chinese-chilli-garlic-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Chilli Garlic Noodles', price: 880, rating: '4.9', description: 'Wok-tossed noodles infused with crispy browned garlic, burnt chilli flakes, and crisp stir-fried greens.', image: '../images/Wajeeha 3304/Chilli Garlic Noodles.jpg', alt: 'Chilli Garlic Noodles sizzling with roasted garlic chips and red chillies' },
    { id: 'chinese-beef-stir-fried-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Beef Stir-Fried Noodles', price: 1050, rating: '4.9', description: 'Velveted beef strips seared in oyster soy glaze with thick noodles, bean sprouts, and fresh scallions.', image: '../images/Wajeeha 3304/Beef Stir-Fried Noodles.jpg', alt: 'Beef Stir-Fried Noodles with seared beef strips and green onions' },
    { id: 'chinese-biang-biang-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Biang Biang Noodles', price: 1020, rating: '4.8', description: 'Wide, chewy hand-pulled belt noodles topped with sizzling garlic chilli oil, black vinegar, and greens.', image: '../images/Wajeeha 3304/Biang Biang Noodles.jpg', alt: 'Wide hand-pulled Biang Biang Noodles drenched in sizzling chilli oil' },
    { id: 'chinese-dan-dan-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Dan Dan Noodles', price: 990, rating: '4.8', description: 'Sichuan-style noodles in a rich roasted-sesame chilli sauce crowned with spiced minced chicken and bok choy.', image: '../images/Wajeeha 3304/Dan Dan Noodles.jpg', alt: 'Dan Dan Noodles topped with savoury minced meat and nutty chilli broth' },
    { id: 'chinese-pan-fried-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Pan Fried Noodles', price: 960, rating: '4.8', description: 'Crispy pan-seared noodle nest topped with stir-fried chicken, mushrooms, and glossy garlic sauce.', image: '../images/Wajeeha 3304/Pan Fried Noodles.jpg', alt: 'Crispy golden Pan Fried Noodles topped with savoury glazed vegetables' },
    { id: 'chinese-tomato-egg-noodles', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Tomato Egg Noodles', price: 790, rating: '4.7', description: 'Homestyle comforting noodles tossed with sweet vine-ripened tomatoes, fluffy scrambled eggs, and scallions.', image: '../images/Wajeeha 3304/Tomato Egg Noodles.jpeg', alt: 'Comforting Tomato Egg Noodles garnished with fresh spring onions' },
    { id: 'chinese-vegetable-chop-suey', category: 'chinese-noodles', categoryLabel: 'Noodles', sectionLabel: 'Noodle Dynasty', noodleDynasty: true, name: 'Vegetable Chop Suey', price: 840, rating: '4.7', description: 'Crisp golden fried noodles smothered in sweet-and-tangy garden vegetable medley and roasted garlic glaze.', image: '../images/Wajeeha 3304/Vegetable Chop Suey.jpg', alt: 'Vegetable Chop Suey with crunchy noodles and glossy vegetable stir-fry' },

    // Chinese Cuisine — Rice & Wok Special (16)
    { id: 'chinese-chicken-fried-rice', category: 'chinese-rice', categoryLabel: 'Rice', sectionLabel: 'Rice and Wok Special', name: 'Chicken Fried Rice', price: 850, rating: '4.9', description: 'Fluffy wok-tossed jasmine rice with diced chicken, scrambled egg, green peas, carrots, and sesame soy.', image: '../images/Wajeeha 3304/Chicken Fried Rice.jpg', alt: 'Chicken Fried Rice with scrambled egg, sweet corn, and spring onions' },
    { id: 'chinese-vegetable-fried-rice', category: 'chinese-rice', categoryLabel: 'Rice', sectionLabel: 'Rice and Wok Special', name: 'Vegetable Fried Rice', price: 720, rating: '4.8', description: 'Light, smoky wok-fried rice packed with crisp diced carrots, sweet peas, cabbage, and spring onions.', image: '../images/Wajeeha 3304/Vegetable Fried Rice.jpg', alt: 'Colourful Vegetable Fried Rice with garden peas, carrots, and scallions' },
    { id: 'chinese-schezwan-rice', category: 'chinese-rice', categoryLabel: 'Rice', sectionLabel: 'Rice and Wok Special', name: 'Schezwan Rice', price: 880, rating: '4.8', description: 'Bold, fiery fried rice infused with house-made Schezwan chilli-garlic paste and crisp wok vegetables.', image: '../images/Wajeeha 3304/Schezwan Rice.jpg', alt: 'Fiery red Schezwan Rice garnished with spring onion rings' },
    { id: 'chinese-chicken-manchurian', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Chicken Manchurian', price: 980, rating: '4.9', description: 'Tender chicken cubes simmered in a rich garlic-ginger soy and tangy tomato gravy with scallions.', image: '../images/Wajeeha 3304/Chicken Manchurian.jpg', alt: 'Chicken Manchurian in rich crimson glaze with spring onions' },
    { id: 'chinese-chicken-shashlik', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Chicken Shashlik', price: 1020, rating: '4.8', description: 'Juicy chicken tossed with crisp bell peppers, sweet onions, and tomatoes in a smoky sweet-tangy glaze.', image: '../images/Wajeeha 3304/Chicken Shashlik.jpg', alt: 'Chicken Shashlik stir-fried with colourful bell peppers and onions' },
    { id: 'chinese-chicken-chilli', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Chicken Chilli', price: 1050, rating: '4.9', description: 'Spicy wok-tossed chicken strips seared with green chillies, garlic, cracked pepper, and oyster soy sauce.', image: '../images/Wajeeha 3304/Chicken Chilli.jpg', alt: 'Wok-seared Chicken Chilli with green chillies and roasted garlic' },
    { id: 'chinese-kung-pao-chicken', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Kung Pao Chicken', price: 1080, rating: '4.8', description: 'Sichuan-inspired wok stir-fry featuring diced chicken, roasted peanuts, whole dried chillies, and tangy sauce.', image: '../images/Wajeeha 3304/Kung Pao Chicken.jpg', alt: 'Kung Pao Chicken cooked with dried red chillies and roasted peanuts' },
    { id: 'chinese-lemon-chicken', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Lemon Chicken', price: 990, rating: '4.7', description: 'Crisp golden-fried chicken fillets draped in a bright, zesty honey-lemon glaze.', image: '../images/Wajeeha 3304/Lemon Chicken.jpg', alt: 'Crispy Lemon Chicken glazed in golden citrus sauce with lemon slices' },
    { id: 'chinese-sesame-chicken', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Sesame Chicken', price: 1040, rating: '4.8', description: 'Crunchy chicken morsels tossed in a glossy honey-sesame reduction and finished with spring onions.', image: '../images/Wajeeha 3304/Sesame Chicken.jpg', alt: 'Sesame Chicken glazed with honey soy and toasted sesame seeds' },
    { id: 'chinese-chicken-cashew-nuts', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Chicken Cashew Nuts', price: 1150, rating: '4.9', description: 'Velvety chicken stir-fried with buttery roasted cashews, bell peppers, and rich oyster-garlic sauce.', image: '../images/Wajeeha 3304/Chicken Cashew Nuts.jpg', alt: 'Chicken Cashew Nuts stir-fried with toasted cashews and crisp vegetables' },
    { id: 'chinese-beef-chilli-dry', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Beef Chilli Dry', price: 1280, rating: '4.9', description: 'High-flame seared beef strips tossed with julienned ginger, green chillies, garlic, and toasted sesame oil.', image: '../images/Wajeeha 3304/Beef Chilli Dry.jpg', alt: 'Beef Chilli Dry flash-fried with crispy ginger and green chillies' },
    { id: 'chinese-chilli-garlic-prawns', category: 'chinese-wok', categoryLabel: 'Wok Mains', sectionLabel: 'Rice and Wok Special', name: 'Chilli Garlic Prawns', price: 1550, rating: '4.9', description: 'Plump Gulf prawns flash-tossed in roasted garlic, crushed red chillies, scallions, and savoury soy glaze.', image: '../images/Wajeeha 3304/Chilli Garlic Prawns.jpg', alt: 'Juicy Chilli Garlic Prawns wok-tossed in spicy aromatic sauce' },
    { id: 'chinese-hot-sour-soup', category: 'chinese-starters', categoryLabel: 'Starters', sectionLabel: 'Rice and Wok Special', name: 'Hot and Sour Soup Bowl', price: 450, rating: '4.8', description: 'Hearty chicken-and-vegetable broth balanced with tangy black vinegar, white pepper, and silky egg ribbons.', image: '../images/Wajeeha 3304/Hot and Sour Soup Bowl.jpg', alt: 'Steaming Hot and Sour Soup Bowl topped with spring onions and black pepper' },
    { id: 'chinese-crispy-spicy-wings', category: 'chinese-starters', categoryLabel: 'Starters', sectionLabel: 'Rice and Wok Special', name: 'Crispy Spicy Wings', price: 690, rating: '4.9', description: 'Double-fried crunchy chicken wings tossed in our fiery garlic chilli glaze and toasted sesame seeds.', image: '../images/Wajeeha 3304/Crispy Spicy Wings.jpg', alt: 'Crispy Spicy Wings glazed in fiery red chilli sauce and sesame' },
    { id: 'chinese-honey-garlic-wings', category: 'chinese-starters', categoryLabel: 'Starters', sectionLabel: 'Rice and Wok Special', name: 'Honey Garlic Wings', price: 720, rating: '4.8', description: 'Golden wings coated in a sweet-and-savoury wild honey, roasted garlic, and aged soy reduction.', image: '../images/Wajeeha 3304/Honey Garlic Wings.jpg', alt: 'Sticky golden Honey Garlic Wings garnished with chives' },
    { id: 'chinese-dynamite-chicken', category: 'chinese-starters', categoryLabel: 'Starters', sectionLabel: 'Rice and Wok Special', name: 'Dynamite Chicken', price: 850, rating: '4.9', description: 'Crispy tempura-battered chicken pieces drizzled in tangy, spiced sriracha mayo over crisp greens.', image: '../images/Wajeeha 3304/Dynamite Chicken.jpg', alt: 'Dynamite Chicken bites drizzled with spicy creamy sriracha mayo' },

    // Chinese Cuisine — Sauce Station (5)
    { id: 'chinese-chilli-oil', category: 'chinese-sauces', categoryLabel: 'Sauces', sectionLabel: 'Sauce Station', name: 'Signature Chilli Oil', price: 180, rating: '4.9', description: 'Slow-infused aromatic chilli crisp packed with toasted garlic, star anise, and smoky red pepper flakes.', image: '../images/Wajeeha 3304/Chilli Oil.png', alt: 'Small bowl of crimson aromatic Chilli Oil with crispy chilli flakes' },
    { id: 'chinese-soy-sauce', category: 'chinese-sauces', categoryLabel: 'Sauces', sectionLabel: 'Sauce Station', name: 'Aged Soy Sauce', price: 150, rating: '4.8', description: 'Naturally brewed umami-rich dark soy dipping side—perfect for noodles, dumplings, and fried rice.', image: '../images/Wajeeha 3304/Soy Sauce .png', alt: 'Serving bowl of rich dark Aged Soy Sauce' },
    { id: 'chinese-schezwan-sauce', category: 'chinese-sauces', categoryLabel: 'Sauces', sectionLabel: 'Sauce Station', name: 'Spicy Schezwan Sauce', price: 180, rating: '4.9', description: 'Fiery garlic, ginger, and red-chilli condiment crafted in-house for an extra bold kick on every bite.', image: '../images/Wajeeha 3304/Schezwan Sauce.png', alt: 'Spicy crimson Schezwan Sauce dip garnished with sesame' },
    { id: 'chinese-oyster-sauce', category: 'chinese-sauces', categoryLabel: 'Sauces', sectionLabel: 'Sauce Station', name: 'Rich Oyster Sauce', price: 190, rating: '4.8', description: 'Silky, savoury caramelized glaze that deepens the umami richness of any wok main or noodle bowl.', image: '../images/Wajeeha 3304/Oyster Sauce.png', alt: 'Glossy dark Oyster Sauce served in a porcelain dip dish' },
    { id: 'chinese-sweet-chilli-sauce', category: 'chinese-sauces', categoryLabel: 'Sauces', sectionLabel: 'Sauce Station', name: 'Sweet Chilli Sauce', price: 170, rating: '4.8', description: 'Sweet, tangy, and gently spiced dipping sauce—an ideal partner for crispy wings and Dynamite Chicken.', image: '../images/Wajeeha 3304/Sweet Chilli Sauce.png', alt: 'Translucent red Sweet Chilli Sauce with visible chilli flecks' }
  ];

  function formatRupees(amount) {
    return 'Rs. ' + Number(amount).toLocaleString('en-US');
  }

  function showGlobalSearchToast(messageText) {
    var bistroToast = document.getElementById('cart-toast');
    var bistroMsg = document.getElementById('cart-toast-message');
    if (bistroToast && bistroMsg) {
      bistroMsg.textContent = messageText;
      bistroToast.classList.add('show');
      global.clearTimeout(bistroToast._hideTimer);
      bistroToast._hideTimer = global.setTimeout(function () {
        bistroToast.classList.remove('show');
      }, 2500);
      return;
    }

    var m3Toast = document.getElementById('cartToast');
    var m3Msg = document.getElementById('cartToastMessage');
    if (m3Toast && m3Msg && global.bootstrap && global.bootstrap.Toast) {
      m3Msg.textContent = messageText;
      global.bootstrap.Toast.getOrCreateInstance(m3Toast, { delay: 2400 }).show();
    }
  }

  function flashButtonAdded(button) {
    var originalHtml = button.getAttribute('data-original-html') || button.innerHTML;
    button.setAttribute('data-original-html', originalHtml);
    button.classList.add('is-confirmed');
    button.innerHTML = '<i class="bi bi-check-lg me-1" aria-hidden="true"></i>Added!';

    global.setTimeout(function () {
      button.classList.remove('is-confirmed');
      button.innerHTML = originalHtml;
    }, 1400);
  }

  function createSearchResultCard(dish) {
    var col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-4';

    var card = document.createElement('article');
    card.className = 'bistro-card';

    var imgWrap = document.createElement('div');
    imgWrap.className = 'bistro-card-img-wrap';

    var img = document.createElement('img');
    img.src = dish.image;
    img.alt = dish.alt || dish.name;
    img.className = 'bistro-card-img';
    img.loading = 'lazy';
    img.onerror = function () {
      this.onerror = null;
      this.src = FALLBACK_IMAGE;
    };

    var statusBadge = document.createElement('span');
    statusBadge.className = 'badge-mint badge-mint-floating';
    statusBadge.textContent = 'Available';

    var categoryTag = document.createElement('span');
    categoryTag.className = 'badge-category-tag';
    categoryTag.textContent = dish.categoryLabel;

    imgWrap.appendChild(img);
    imgWrap.appendChild(statusBadge);
    imgWrap.appendChild(categoryTag);

    var body = document.createElement('div');
    body.className = 'bistro-card-body';

    var headerRow = document.createElement('div');
    headerRow.className = 'd-flex justify-content-between align-items-start gap-2 mb-1';

    var title = document.createElement('h3');
    title.className = 'dish-title';
    title.textContent = dish.name;

    var rating = document.createElement('span');
    rating.className = 'dish-rating';
    rating.innerHTML = '<i class="bi bi-star-fill" aria-hidden="true"></i> ' + dish.rating;

    headerRow.appendChild(title);
    headerRow.appendChild(rating);

    var desc = document.createElement('p');
    desc.className = 'dish-description';
    desc.textContent = dish.description;

    var footerRow = document.createElement('div');
    footerRow.className = 'd-flex justify-content-between align-items-center pt-2 border-top border-secondary border-opacity-25';

    var price = document.createElement('span');
    price.className = 'dish-price';
    price.textContent = formatRupees(dish.price);

    var actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'btn btn-bistro-primary btn-sm';

    var isDesiCustomizable = (dish.category === 'biryani' || dish.category === 'karahi') &&
      typeof global.openCustomizer === 'function';

    if (isDesiCustomizable) {
      actionBtn.innerHTML = '<i class="bi bi-sliders me-1" aria-hidden="true"></i>Customize Your Plate';
      actionBtn.addEventListener('click', function () {
        global.openCustomizer(dish.id);
      });
    } else {
      actionBtn.innerHTML = '<i class="bi bi-bag-plus me-1" aria-hidden="true"></i>Add to Cart';
      actionBtn.addEventListener('click', function () {
        if (dish.category === 'karahi' && typeof global.onDesiDishAddedToCart === 'function') {
          global.onDesiDishAddedToCart({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            quantity: 1,
            image: dish.image,
            category: 'karahi'
          });
        } else if (global.FlavourCart && typeof global.FlavourCart.addItem === 'function') {
          global.FlavourCart.addItem({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            quantity: 1,
            image: dish.image
          });
        }

        flashButtonAdded(actionBtn);
        showGlobalSearchToast(dish.name + ' added to cart!');

        if (dish.noodleDynasty && typeof global.openNoodleUtensilModal === 'function') {
          global.openNoodleUtensilModal(dish.name);
        }
      });
    }

    footerRow.appendChild(price);
    footerRow.appendChild(actionBtn);

    body.appendChild(headerRow);
    body.appendChild(desc);
    body.appendChild(footerRow);

    card.appendChild(imgWrap);
    card.appendChild(body);
    col.appendChild(card);

    return col;
  }

  function initGlobalMenuSearch() {
    var searchInput = document.querySelector('[data-global-search-input]');
    var countEl = document.querySelector('[data-global-search-count]');
    var resultsSection = document.getElementById('global-search-results');
    var resultsGrid = document.getElementById('global-search-grid');
    var emptySection = document.getElementById('global-no-dishes-message');
    var resetBtn = document.getElementById('global-reset-search-btn');

    if (!searchInput || !resultsSection || !resultsGrid) {
      return;
    }

    var localPageSections = document.querySelectorAll('.desi-section, .chinese-category-section, .m3-page-content');
    var defaultCount = null;

    function captureDefaultCount() {
      if (defaultCount === null && countEl) {
        var parsed = parseInt(countEl.textContent, 10);
        if (!isNaN(parsed) && parsed > 0) {
          defaultCount = parsed;
        }
      }
    }

    function applyGlobalSearch(rawQuery) {
      captureDefaultCount();
      var query = (rawQuery || '').trim().toLowerCase();

      if (!query) {
        resultsSection.classList.add('d-none');
        resultsGrid.innerHTML = '';
        if (emptySection) {
          emptySection.classList.add('d-none');
        }
        for (var i = 0; i < localPageSections.length; i++) {
          localPageSections[i].classList.remove('d-none');
        }
        if (countEl && defaultCount !== null) {
          countEl.textContent = String(defaultCount);
        }
        return;
      }

      for (var j = 0; j < localPageSections.length; j++) {
        localPageSections[j].classList.add('d-none');
      }

      var matches = ALL_DISHES.filter(function (dish) {
        var haystack = (
          dish.name + ' ' +
          dish.categoryLabel + ' ' +
          dish.sectionLabel + ' ' +
          dish.description
        ).toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      resultsGrid.innerHTML = '';

      if (countEl) {
        countEl.textContent = String(matches.length);
      }

      if (matches.length === 0) {
        resultsSection.classList.add('d-none');
        if (emptySection) {
          emptySection.classList.remove('d-none');
        }
        return;
      }

      if (emptySection) {
        emptySection.classList.add('d-none');
      }

      for (var k = 0; k < matches.length; k++) {
        resultsGrid.appendChild(createSearchResultCard(matches[k]));
      }
      resultsSection.classList.remove('d-none');
    }

    searchInput.addEventListener('input', function () {
      applyGlobalSearch(this.value);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        searchInput.value = '';
        applyGlobalSearch('');
        searchInput.focus();
      });
    }

    global.setTimeout(captureDefaultCount, 0);
  }

  global.FlavourMenuCatalog = ALL_DISHES;
  global.FlavourGlobalSearchActive = true;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalMenuSearch);
  } else {
    initGlobalMenuSearch();
  }
})(window);
