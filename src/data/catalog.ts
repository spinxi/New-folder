import { Category, Product } from "@/types/store";

export const CATEGORIES: Category[] = [
  {
    "slug": "tableware",
    "name": {
      "ka": "ჭურჭელი",
      "en": "Tableware"
    },
    "subtitle": {
      "ka": "კერამიკა, მინა და სერვირება",
      "en": "Stoneware, glass & dining"
    },
    "image": "/brand/category-tableware.jpg",
    "tone": "terracotta"
  },
  {
    "slug": "kitchen",
    "name": {
      "ka": "სამზარეულო",
      "en": "Kitchen"
    },
    "subtitle": {
      "ka": "სამზარეულოს აქსესუარები",
      "en": "Culinary essentials"
    },
    "image": "/brand/category-kitchen.jpg",
    "tone": "olive"
  },
  {
    "slug": "textiles",
    "name": {
      "ka": "ტექსტილი",
      "en": "Textiles"
    },
    "subtitle": {
      "ka": "სუფრები და ხელსაწმენდები",
      "en": "Table linen & cotton"
    },
    "image": "/brand/textiles-3.jpg",
    "tone": "linen"
  },
  {
    "slug": "bedroom",
    "name": {
      "ka": "საძინებელი",
      "en": "Bedroom"
    },
    "subtitle": {
      "ka": "აბრეშუმი, ბალიშები და საბნები",
      "en": "Silk pillowcases & bedding"
    },
    "image": "/brand/category-bedroom.jpg",
    "tone": "sand"
  },
  {
    "slug": "living-room",
    "name": {
      "ka": "მისაღები ოთახი",
      "en": "Living Room"
    },
    "subtitle": {
      "ka": "სანათები და დეკორი",
      "en": "Lamps & ceramic accents"
    },
    "image": "/brand/living-room-5.jpg",
    "tone": "charcoal"
  },
  {
    "slug": "bathroom",
    "name": {
      "ka": "სააბაზანო",
      "en": "Bathroom"
    },
    "subtitle": {
      "ka": "Zefiro-ს პირსახოცები და მოვლა",
      "en": "Zefiro towels & bath care"
    },
    "image": "/brand/bathroom-3.jpg",
    "tone": "stone"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "ta-01",
    "slug": "tableware-1",
    "sku": "CC-TA-101",
    "category": "tableware",
    "name": {
      "ka": "ფერადი ჭიქების კომპლექტი 8.8X21 სმ.",
      "en": "Colored Glassware Set (4 pcs)"
    },
    "description": {
      "ka": "ფერადი ჭიქების კომპლექტი 8.8X21 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Colored Glassware Set (4 pcs). Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "8.8X21 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 138,
    "compareAtGel": 230,
    "isNew": true,
    "isOffer": true,
    "initialStock": 10,
    "images": [
      "/brand/tableware-1.jpg"
    ],
    "tone": "terracotta"
  },
  {
    "id": "ta-02",
    "slug": "tableware-2",
    "sku": "CC-TA-102",
    "category": "tableware",
    "name": {
      "ka": "ჯამი 7.2X23.9 სმ.",
      "en": "Stoneware Serving Bowl 23.9 cm"
    },
    "description": {
      "ka": "ჯამი 7.2X23.9 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Serving Bowl 23.9 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "7.2X23.9 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 60,
    "compareAtGel": 75,
    "isNew": false,
    "isOffer": true,
    "initialStock": 12,
    "images": [
      "/brand/tableware-2.JPG"
    ],
    "tone": "linen"
  },
  {
    "id": "ta-03",
    "slug": "tableware-3",
    "sku": "CC-TA-103",
    "category": "tableware",
    "name": {
      "ka": "ფიალა 6.5X14 სმ.",
      "en": "Stoneware Cereal Bowl 14 cm"
    },
    "description": {
      "ka": "ფიალა 6.5X14 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Cereal Bowl 14 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "6.5X14 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 40,
    "compareAtGel": 50,
    "isNew": false,
    "isOffer": true,
    "initialStock": 14,
    "images": [
      "/brand/tableware-3.JPG"
    ],
    "tone": "sand"
  },
  {
    "id": "ta-04",
    "slug": "tableware-4",
    "sku": "CC-TA-104",
    "category": "tableware",
    "name": {
      "ka": "ჯამი 5.1X21.8 სმ.",
      "en": "Stoneware Pasta Bowl 21.8 cm"
    },
    "description": {
      "ka": "ჯამი 5.1X21.8 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Pasta Bowl 21.8 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "5.1X21.8 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 88,
    "compareAtGel": 110,
    "isNew": true,
    "isOffer": true,
    "initialStock": 16,
    "images": [
      "/brand/tableware-4.JPG"
    ],
    "tone": "olive"
  },
  {
    "id": "ta-05",
    "slug": "tableware-5",
    "sku": "CC-TA-105",
    "category": "tableware",
    "name": {
      "ka": "თეფში 27 სმ.",
      "en": "Stoneware Dinner Plate 27 cm"
    },
    "description": {
      "ka": "თეფში 27 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Dinner Plate 27 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 60,
    "compareAtGel": 75,
    "isNew": false,
    "isOffer": true,
    "initialStock": 3,
    "images": [
      "/brand/tableware-5.JPG"
    ],
    "tone": "charcoal"
  },
  {
    "id": "ta-06",
    "slug": "tableware-6",
    "sku": "CC-TA-106",
    "category": "tableware",
    "name": {
      "ka": "თეფში 16.5 სმ.",
      "en": "Stoneware Side Plate 16.5 cm"
    },
    "description": {
      "ka": "თეფში 16.5 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Side Plate 16.5 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 40,
    "compareAtGel": 50,
    "isNew": false,
    "isOffer": true,
    "initialStock": 20,
    "images": [
      "/brand/tableware-6.JPG"
    ],
    "tone": "stone"
  },
  {
    "id": "ki-01",
    "slug": "kitchen-1",
    "sku": "CC-KI-111",
    "category": "kitchen",
    "name": {
      "ka": "ყინულის სათლი LINEA PERLATO",
      "en": "Linea Perlato Ice Bucket"
    },
    "description": {
      "ka": "ყინულის სათლი LINEA PERLATO. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Linea Perlato Ice Bucket. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "15X15.5 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 192,
    "compareAtGel": 240,
    "isNew": true,
    "isOffer": true,
    "initialStock": 10,
    "images": [
      "/brand/kitchen-1.jpg"
    ],
    "tone": "linen"
  },
  {
    "id": "ki-02",
    "slug": "kitchen-2",
    "sku": "CC-KI-112",
    "category": "kitchen",
    "name": {
      "ka": "სამზარეულოს აქსესუარების ჩასადები",
      "en": "Stoneware Utensil Holder"
    },
    "description": {
      "ka": "სამზარეულოს აქსესუარების ჩასადები. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Utensil Holder. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 68.8,
    "compareAtGel": 86,
    "isNew": false,
    "isOffer": true,
    "initialStock": 12,
    "images": [
      "/brand/kitchen-2.jpg"
    ],
    "tone": "sand"
  },
  {
    "id": "ki-03",
    "slug": "kitchen-3",
    "sku": "CC-KI-113",
    "category": "kitchen",
    "name": {
      "ka": "სადილის კოვზის დასადები",
      "en": "Stoneware Spoon Rest"
    },
    "description": {
      "ka": "სადილის კოვზის დასადები. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Spoon Rest. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სიგრძე - 17 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 32,
    "compareAtGel": 40,
    "isNew": false,
    "isOffer": true,
    "initialStock": 14,
    "images": [
      "/brand/kitchen-3.jpg"
    ],
    "tone": "olive"
  },
  {
    "id": "ki-04",
    "slug": "kitchen-4",
    "sku": "CC-KI-114",
    "category": "kitchen",
    "name": {
      "ka": "კონტეინერი 18 სმ.",
      "en": "Stoneware Storage Canister 18 cm"
    },
    "description": {
      "ka": "კონტეინერი 18 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Storage Canister 18 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 68.8,
    "compareAtGel": 86,
    "isNew": true,
    "isOffer": true,
    "initialStock": 16,
    "images": [
      "/brand/kitchen-4.jpg"
    ],
    "tone": "charcoal"
  },
  {
    "id": "ki-05",
    "slug": "kitchen-5",
    "sku": "CC-KI-115",
    "category": "kitchen",
    "name": {
      "ka": "კონტეინერი 10.5X17 სმ.",
      "en": "Stoneware Storage Jar 10.5×17 cm"
    },
    "description": {
      "ka": "კონტეინერი 10.5X17 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Storage Jar 10.5×17 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 81.6,
    "compareAtGel": 102,
    "isNew": false,
    "isOffer": true,
    "initialStock": 3,
    "images": [
      "/brand/kitchen-5.jpg"
    ],
    "tone": "stone"
  },
  {
    "id": "ki-06",
    "slug": "kitchen-6",
    "sku": "CC-KI-116",
    "category": "kitchen",
    "name": {
      "ka": "კონტეინერი 10X13 სმ.",
      "en": "Stoneware Storage Jar 10×13 cm"
    },
    "description": {
      "ka": "კონტეინერი 10X13 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Storage Jar 10×13 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 60.8,
    "compareAtGel": 76,
    "isNew": false,
    "isOffer": true,
    "initialStock": 20,
    "images": [
      "/brand/kitchen-6.jpg"
    ],
    "tone": "terracotta"
  },
  {
    "id": "te-01",
    "slug": "textiles-1",
    "sku": "CC-TE-121",
    "category": "textiles",
    "name": {
      "ka": "ლანგარი 2.7X22.6X32.7 სმ.",
      "en": "Stoneware Rectangular Platter"
    },
    "description": {
      "ka": "ლანგარი 2.7X22.6X32.7 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stoneware Rectangular Platter. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "2.7X22.6X32.7 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 176,
    "compareAtGel": 220,
    "isNew": true,
    "isOffer": true,
    "initialStock": 10,
    "images": [
      "/brand/textiles-1.JPG"
    ],
    "tone": "sand"
  },
  {
    "id": "te-02",
    "slug": "textiles-2",
    "sku": "CC-TE-122",
    "category": "textiles",
    "name": {
      "ka": "ხელსაწმენდი 42X42 სმ. კომპლექტი",
      "en": "Pure Cotton Napkins (Set of 2)"
    },
    "description": {
      "ka": "ხელსაწმენდი 42X42 სმ. კომპლექტი. 100% კოტონი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Pure Cotton Napkins (Set of 2). Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "100% კოტონი",
      "en": "100% კოტონი"
    },
    "dimensions": "42X42 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 45.6,
    "compareAtGel": 57,
    "isNew": false,
    "isOffer": true,
    "initialStock": 12,
    "images": [
      "/brand/textiles-2.jpg"
    ],
    "tone": "olive"
  },
  {
    "id": "te-03",
    "slug": "textiles-3",
    "sku": "CC-TE-123",
    "category": "textiles",
    "name": {
      "ka": "სუფრა 140X200 სმ.",
      "en": "Pure Cotton Tablecloth 140×200 cm"
    },
    "description": {
      "ka": "სუფრა 140X200 სმ.. 100% კოტონი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Pure Cotton Tablecloth 140×200 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "100% კოტონი",
      "en": "100% კოტონი"
    },
    "dimensions": "140X200 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 256,
    "compareAtGel": 320,
    "isNew": false,
    "isOffer": true,
    "initialStock": 14,
    "images": [
      "/brand/textiles-3.jpg"
    ],
    "tone": "charcoal"
  },
  {
    "id": "te-04",
    "slug": "textiles-4",
    "sku": "CC-TE-124",
    "category": "textiles",
    "name": {
      "ka": "სალათის კოვზების კომპლექტი LINEA PERLATO",
      "en": "Linea Perlato Salad Servers"
    },
    "description": {
      "ka": "სალათის კოვზების კომპლექტი LINEA PERLATO. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Linea Perlato Salad Servers. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "23.8 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 200,
    "compareAtGel": 250,
    "isNew": true,
    "isOffer": true,
    "initialStock": 16,
    "images": [
      "/brand/textiles-4.jpg"
    ],
    "tone": "stone"
  },
  {
    "id": "te-05",
    "slug": "textiles-5",
    "sku": "CC-TE-125",
    "category": "textiles",
    "name": {
      "ka": "სერვირების დანა LINEA PERLATO",
      "en": "Linea Perlato Serving Knife"
    },
    "description": {
      "ka": "სერვირების დანა LINEA PERLATO. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Linea Perlato Serving Knife. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "25 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 40,
    "compareAtGel": 50,
    "isNew": false,
    "isOffer": true,
    "initialStock": 3,
    "images": [
      "/brand/textiles-5.jpg"
    ],
    "tone": "terracotta"
  },
  {
    "id": "te-06",
    "slug": "textiles-6",
    "sku": "CC-TE-126",
    "category": "textiles",
    "name": {
      "ka": "სპაგეტის კოვზი LINEA PERLATO",
      "en": "Linea Perlato Spaghetti Server"
    },
    "description": {
      "ka": "სპაგეტის კოვზი LINEA PERLATO. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Linea Perlato Spaghetti Server. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "25 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 72,
    "compareAtGel": 90,
    "isNew": false,
    "isOffer": true,
    "initialStock": 20,
    "images": [
      "/brand/textiles-6.jpg"
    ],
    "tone": "linen"
  },
  {
    "id": "be-01",
    "slug": "bedroom-1",
    "sku": "CC-BE-131",
    "category": "bedroom",
    "name": {
      "ka": "აბრეშუმის ბალიშის პირი 50X80 სმ.",
      "en": "Pure Silk Pillowcase 50×80 cm"
    },
    "description": {
      "ka": "აბრეშუმის ბალიშის პირი 50X80 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Pure Silk Pillowcase 50×80 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "50X80 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 460,
    "isNew": true,
    "isOffer": false,
    "initialStock": 10,
    "images": [
      "/brand/bedroom-1.jpg"
    ],
    "tone": "olive"
  },
  {
    "id": "be-02",
    "slug": "bedroom-2",
    "sku": "CC-BE-132",
    "category": "bedroom",
    "name": {
      "ka": "აბრეშუმის ბალიშის პირი 50X80 სმ.",
      "en": "Pure Silk Pillowcase Ivory 50×80 cm"
    },
    "description": {
      "ka": "აბრეშუმის ბალიშის პირი 50X80 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Pure Silk Pillowcase Ivory 50×80 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "50X80 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 460,
    "isNew": false,
    "isOffer": false,
    "initialStock": 12,
    "images": [
      "/brand/bedroom-2.jpg"
    ],
    "tone": "charcoal"
  },
  {
    "id": "be-03",
    "slug": "bedroom-3",
    "sku": "CC-BE-133",
    "category": "bedroom",
    "name": {
      "ka": "ბალიში მიკროსფეროების შიგთავსით 60X60 სმ.",
      "en": "Microsphere Ergonomic Pillow 60×60 cm"
    },
    "description": {
      "ka": "ბალიში მიკროსფეროების შიგთავსით 60X60 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Microsphere Ergonomic Pillow 60×60 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "36X60 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 140,
    "compareAtGel": 175,
    "isNew": false,
    "isOffer": true,
    "initialStock": 14,
    "images": [
      "/brand/bedroom-3.jpg"
    ],
    "tone": "stone"
  },
  {
    "id": "be-04",
    "slug": "bedroom-4",
    "sku": "CC-BE-134",
    "category": "bedroom",
    "name": {
      "ka": "ბალიში ბავშვის მიკროსფეროების შიგთავსით 30X50 სმ.",
      "en": "Kids Soft Cotton Pillow 30×50 cm"
    },
    "description": {
      "ka": "ბალიში ბავშვის მიკროსფეროების შიგთავსით 30X50 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Kids Soft Cotton Pillow 30×50 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "30X50 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 73.6,
    "compareAtGel": 92,
    "isNew": true,
    "isOffer": true,
    "initialStock": 16,
    "images": [
      "/brand/bedroom-4.jpg"
    ],
    "tone": "terracotta"
  },
  {
    "id": "be-05",
    "slug": "bedroom-5",
    "sku": "CC-BE-135",
    "category": "bedroom",
    "name": {
      "ka": "ბალიში ზამბარიანი 40X70 სმ.",
      "en": "Spring Support Pillow 40×70 cm"
    },
    "description": {
      "ka": "ბალიში ზამბარიანი 40X70 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Spring Support Pillow 40×70 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "40X70 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 140,
    "compareAtGel": 175,
    "isNew": false,
    "isOffer": true,
    "initialStock": 3,
    "images": [
      "/brand/bedroom-5.jpg"
    ],
    "tone": "linen"
  },
  {
    "id": "be-06",
    "slug": "bedroom-6",
    "sku": "CC-BE-136",
    "category": "bedroom",
    "name": {
      "ka": "საბანი STOP OCEAN PLASTIC 220X240 სმ. DOUBLE",
      "en": "Stop Ocean Plastic Duvet 220×240 cm"
    },
    "description": {
      "ka": "საბანი STOP OCEAN PLASTIC 220X240 სმ. DOUBLE. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Stop Ocean Plastic Duvet 220×240 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "220X240 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 920,
    "compareAtGel": 1150,
    "isNew": false,
    "isOffer": true,
    "initialStock": 20,
    "images": [
      "/brand/bedroom-6.jpg"
    ],
    "tone": "sand"
  },
  {
    "id": "li-01",
    "slug": "living-room-1",
    "sku": "CC-LI-141",
    "category": "living-room",
    "name": {
      "ka": "დეკორატიული ლანგარი 16.5X20 სმ.",
      "en": "Ceramic Decorative Tray 16.5×20 cm"
    },
    "description": {
      "ka": "დეკორატიული ლანგარი 16.5X20 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Ceramic Decorative Tray 16.5×20 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "16.5X20 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 176,
    "compareAtGel": 220,
    "isNew": true,
    "isOffer": true,
    "initialStock": 10,
    "images": [
      "/brand/living-room-1.jpg"
    ],
    "tone": "charcoal"
  },
  {
    "id": "li-02",
    "slug": "living-room-2",
    "sku": "CC-LI-142",
    "category": "living-room",
    "name": {
      "ka": "დეკორატიული ლანგარი 16.5X20 სმ.",
      "en": "Ceramic Decorative Tray Terracotta"
    },
    "description": {
      "ka": "დეკორატიული ლანგარი 16.5X20 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Ceramic Decorative Tray Terracotta. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "16.5X20 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 176,
    "compareAtGel": 220,
    "isNew": false,
    "isOffer": true,
    "initialStock": 12,
    "images": [
      "/brand/living-room-2.jpg"
    ],
    "tone": "stone"
  },
  {
    "id": "li-03",
    "slug": "living-room-3",
    "sku": "CC-LI-143",
    "category": "living-room",
    "name": {
      "ka": "დეკორატიული ლანგარი 16.5X20 სმ.",
      "en": "Ceramic Decorative Tray Sand"
    },
    "description": {
      "ka": "დეკორატიული ლანგარი 16.5X20 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Ceramic Decorative Tray Sand. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "16.5X20 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 176,
    "compareAtGel": 220,
    "isNew": false,
    "isOffer": true,
    "initialStock": 14,
    "images": [
      "/brand/living-room-3.jpg"
    ],
    "tone": "terracotta"
  },
  {
    "id": "li-04",
    "slug": "living-room-4",
    "sku": "CC-LI-144",
    "category": "living-room",
    "name": {
      "ka": "საფერფლე 16.5X20 სმ.",
      "en": "Ceramic Table Ashtray 16.5×20 cm"
    },
    "description": {
      "ka": "საფერფლე 16.5X20 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Ceramic Table Ashtray 16.5×20 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "16.5X20 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 176,
    "compareAtGel": 220,
    "isNew": true,
    "isOffer": true,
    "initialStock": 16,
    "images": [
      "/brand/living-room-4.jpg"
    ],
    "tone": "linen"
  },
  {
    "id": "li-05",
    "slug": "living-room-5",
    "sku": "CC-LI-145",
    "category": "living-room",
    "name": {
      "ka": "სანათი 30X48 სმ.",
      "en": "Architectural Metal Lamp 30×48 cm"
    },
    "description": {
      "ka": "სანათი 30X48 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Architectural Metal Lamp 30×48 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "30X48 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 480,
    "compareAtGel": 600,
    "isNew": false,
    "isOffer": true,
    "initialStock": 3,
    "images": [
      "/brand/living-room-5.jpg"
    ],
    "tone": "sand"
  },
  {
    "id": "li-06",
    "slug": "living-room-6",
    "sku": "CC-LI-146",
    "category": "living-room",
    "name": {
      "ka": "სანათი 24X38 სმ.",
      "en": "Table Metal Lamp 24×38 cm"
    },
    "description": {
      "ka": "სანათი 24X38 სმ.. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Table Metal Lamp 24×38 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "24X38 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 392,
    "compareAtGel": 490,
    "isNew": false,
    "isOffer": true,
    "initialStock": 20,
    "images": [
      "/brand/living-room-6.jpg"
    ],
    "tone": "olive"
  },
  {
    "id": "ba-01",
    "slug": "bathroom-1",
    "sku": "CC-BA-151",
    "category": "bathroom",
    "name": {
      "ka": "სახის დასაბანი ხელთათმანი",
      "en": "Facial Cleansing Mitt"
    },
    "description": {
      "ka": "სახის დასაბანი ხელთათმანი. კერამიკა / ბამბა. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Facial Cleansing Mitt. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "კერამიკა / ბამბა",
      "en": "კერამიკა / ბამბა"
    },
    "dimensions": "10X12 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 15,
    "compareAtGel": 50,
    "isNew": true,
    "isOffer": true,
    "initialStock": 10,
    "images": [
      "/brand/bathroom-1.png"
    ],
    "tone": "stone"
  },
  {
    "id": "ba-02",
    "slug": "bathroom-2",
    "sku": "CC-BA-152",
    "category": "bathroom",
    "name": {
      "ka": "ტონალურის მოსაცილებელი 2 ცალი დისკი",
      "en": "Reusable Cleansing Pads (2 pcs)"
    },
    "description": {
      "ka": "ტონალურის მოსაცილებელი 2 ცალი დისკი. პოლიესტერი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Reusable Cleansing Pads (2 pcs). Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "პოლიესტერი",
      "en": "პოლიესტერი"
    },
    "dimensions": "სტანდარტული",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 40,
    "compareAtGel": 50,
    "isNew": false,
    "isOffer": true,
    "initialStock": 12,
    "images": [
      "/brand/bathroom-2.png"
    ],
    "tone": "terracotta"
  },
  {
    "id": "ba-03",
    "slug": "bathroom-3",
    "sku": "CC-BA-153",
    "category": "bathroom",
    "name": {
      "ka": "პირსახოცი ZEFIRO 90X150 სმ.",
      "en": "Zefiro Cotton Bath Sheet 90×150 cm"
    },
    "description": {
      "ka": "პირსახოცი ZEFIRO 90X150 სმ.. 100% კოტონი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Zefiro Cotton Bath Sheet 90×150 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "100% კოტონი",
      "en": "100% კოტონი"
    },
    "dimensions": "90X150 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 144,
    "compareAtGel": 180,
    "isNew": false,
    "isOffer": true,
    "initialStock": 14,
    "images": [
      "/brand/bathroom-3.jpg"
    ],
    "tone": "linen"
  },
  {
    "id": "ba-04",
    "slug": "bathroom-4",
    "sku": "CC-BA-154",
    "category": "bathroom",
    "name": {
      "ka": "პირსახოცი ZEFIRO 60X100 სმ.",
      "en": "Zefiro Cotton Hand Towel 60×100 cm"
    },
    "description": {
      "ka": "პირსახოცი ZEFIRO 60X100 სმ.. 100% კოტონი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Zefiro Cotton Hand Towel 60×100 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "100% კოტონი",
      "en": "100% კოტონი"
    },
    "dimensions": "60X100 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 76.8,
    "compareAtGel": 96,
    "isNew": true,
    "isOffer": true,
    "initialStock": 16,
    "images": [
      "/brand/bathroom-4.jpg"
    ],
    "tone": "sand"
  },
  {
    "id": "ba-05",
    "slug": "bathroom-5",
    "sku": "CC-BA-155",
    "category": "bathroom",
    "name": {
      "ka": "პირსახოცი ZEFIRO 40X60 სმ.",
      "en": "Zefiro Cotton Guest Towel 40×60 cm"
    },
    "description": {
      "ka": "პირსახოცი ZEFIRO 40X60 სმ.. 100% კოტონი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Zefiro Cotton Guest Towel 40×60 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "100% კოტონი",
      "en": "100% კოტონი"
    },
    "dimensions": "40X60 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 36,
    "compareAtGel": 45,
    "isNew": false,
    "isOffer": true,
    "initialStock": 3,
    "images": [
      "/brand/bathroom-5.jpg"
    ],
    "tone": "olive"
  },
  {
    "id": "ba-06",
    "slug": "bathroom-6",
    "sku": "CC-BA-156",
    "category": "bathroom",
    "name": {
      "ka": "პირსახოცი ZEFIRO 90X150 სმ.",
      "en": "Zefiro Bath Towel Sand 90×150 cm"
    },
    "description": {
      "ka": "პირსახოცი ZEFIRO 90X150 სმ.. 100% კოტონი. იტალიური დიზაინი Coincasa-ს კოლექციიდან.",
      "en": "Zefiro Bath Towel Sand 90×150 cm. Crafted for modern Italian living from the Coincasa collection."
    },
    "material": {
      "ka": "100% კოტონი",
      "en": "100% კოტონი"
    },
    "dimensions": "90X150 სმ.",
    "color": {
      "ka": "Coincasa კოლექცია",
      "en": "Coincasa Edition"
    },
    "priceGel": 144,
    "compareAtGel": 180,
    "isNew": false,
    "isOffer": true,
    "initialStock": 20,
    "images": [
      "/brand/bathroom-6.jpg"
    ],
    "tone": "charcoal"
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
