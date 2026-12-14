// Independent editorial classification. Entries are types, not offers, SKUs, stock or verified origin claims.
// Trade names and grades require evidence before a dedicated guide is published.
export const productTypeGroups = [
  {
    "id": "agarwood",
    "en": "Oud and agarwood",
    "ar": "العود وخشب العود",
    "parent": "oud-wood",
    "fields": "Botanical identity, harvest origin, physical form, resin evidence, traceability",
    "evidence": "CITES species listing; botanical literature; documented lot descriptions",
    "types": [
      {
        "id": "raw-agarwood",
        "en": "Raw agarwood",
        "ar": "خشب العود الخام"
      },
      {
        "id": "agarwood-chips",
        "en": "Agarwood chips",
        "ar": "رقائق العود"
      },
      {
        "id": "incense-grade-chips",
        "en": "Incense-grade chips",
        "ar": "رقائق عود للبخور"
      },
      {
        "id": "sinking-agarwood",
        "en": "Sinking agarwood",
        "ar": "عود غاطس"
      },
      {
        "id": "partially-sinking-agarwood",
        "en": "Partially sinking agarwood",
        "ar": "عود شبه غاطس"
      },
      {
        "id": "non-sinking-agarwood",
        "en": "Non-sinking agarwood",
        "ar": "عود غير غاطس"
      },
      {
        "id": "wild-agarwood",
        "en": "Wild agarwood",
        "ar": "عود بري"
      },
      {
        "id": "cultivated-agarwood",
        "en": "Cultivated agarwood",
        "ar": "عود مزروع"
      },
      {
        "id": "agarwood-blocks",
        "en": "Agarwood blocks",
        "ar": "قطع عود كبيرة"
      },
      {
        "id": "agarwood-slivers",
        "en": "Agarwood slivers",
        "ar": "شظايا العود"
      },
      {
        "id": "agarwood-powder",
        "en": "Agarwood powder",
        "ar": "مسحوق العود"
      },
      {
        "id": "agarwood-dust",
        "en": "Agarwood dust",
        "ar": "نشارة العود"
      },
      {
        "id": "agarwood-beads",
        "en": "Agarwood beads",
        "ar": "خرز العود"
      },
      {
        "id": "agarwood-carvings",
        "en": "Agarwood carvings",
        "ar": "منحوتات العود"
      },
      {
        "id": "kyara-and-kynam",
        "en": "Kyara and Kynam",
        "ar": "كيارا وكينام"
      },
      {
        "id": "collector-grade-wood",
        "en": "Collector-grade wood",
        "ar": "عود للمقتنين"
      },
      {
        "id": "vintage-agarwood",
        "en": "Vintage agarwood",
        "ar": "عود معتق"
      }
    ]
  },
  {
    "id": "oud-oils",
    "en": "Oud oils and extracts",
    "ar": "زيوت العود ومستخلصاته",
    "parent": "oud-oil",
    "fields": "Species, feedstock, extraction process, distillation location, batch identity",
    "evidence": "CITES; peer-reviewed extraction literature; batch documentation",
    "types": [
      {
        "id": "dehn-al-oud",
        "en": "Dehn Al Oud",
        "ar": "دهن العود"
      },
      {
        "id": "hydrodistilled-oud-oil",
        "en": "Hydrodistilled oud oil",
        "ar": "دهن عود بالتقطير المائي"
      },
      {
        "id": "steam-distilled-oud-oil",
        "en": "Steam-distilled oud oil",
        "ar": "دهن عود بالتقطير بالبخار"
      },
      {
        "id": "vintage-oud-oil",
        "en": "Vintage oud oil",
        "ar": "دهن عود معتق"
      },
      {
        "id": "wild-source-oud-oil",
        "en": "Wild-source oud oil",
        "ar": "دهن عود بري"
      },
      {
        "id": "cultivated-source-oud-oil",
        "en": "Cultivated-source oud oil",
        "ar": "دهن عود مزروع"
      },
      {
        "id": "boya-oil-fat-oud",
        "en": "Boya oil (Fat Oud)",
        "ar": "زيت البويا (دهن العود الدهني)"
      },
      {
        "id": "regional-boya-oils",
        "en": "Regional Boya oils",
        "ar": "زيوت البويا الإقليمية"
      },
      {
        "id": "agarwood-hydrosol",
        "en": "Agarwood hydrosol",
        "ar": "ماء تقطير العود"
      },
      {
        "id": "agarwood-absolute",
        "en": "Agarwood absolute",
        "ar": "مطلق العود"
      },
      {
        "id": "agarwood-co2-extract",
        "en": "Agarwood CO2 extract",
        "ar": "مستخلص العود بثاني أكسيد الكربون"
      },
      {
        "id": "oud-accords",
        "en": "Oud accords",
        "ar": "أكوردات العود"
      },
      {
        "id": "oud-compounding-bases",
        "en": "Oud compounding bases",
        "ar": "قواعد تركيب العود"
      },
      {
        "id": "oud-fixative-blends",
        "en": "Oud fixative blends",
        "ar": "خلطات تثبيت العود"
      }
    ]
  },
  {
    "id": "origins",
    "en": "Agarwood origin collections",
    "ar": "مجموعات العود حسب المنشأ",
    "parent": "oud-wood",
    "fields": "Harvest geography versus trade name, species, processing location, documentary evidence",
    "evidence": "CITES; Plants of the World Online; geographic and trade literature",
    "types": [
      {
        "id": "assam-hindi-oud",
        "en": "Assam Hindi oud",
        "ar": "عود آسام الهندي"
      },
      {
        "id": "hojai-oud",
        "en": "Hojai oud",
        "ar": "عود هوجاي"
      },
      {
        "id": "nagaland-oud",
        "en": "Nagaland oud",
        "ar": "عود ناغالاند"
      },
      {
        "id": "manipur-oud",
        "en": "Manipur oud",
        "ar": "عود مانيبور"
      },
      {
        "id": "meghalaya-oud",
        "en": "Meghalaya oud",
        "ar": "عود ميغالايا"
      },
      {
        "id": "kalakasi-trade-designation",
        "en": "Kalakasi trade designation",
        "ar": "تسمية كالاكاسي التجارية"
      },
      {
        "id": "kodumuri-trade-designation",
        "en": "Kodumuri trade designation",
        "ar": "تسمية كودوموري التجارية"
      },
      {
        "id": "silani-ceylon-oud",
        "en": "Silani Ceylon oud",
        "ar": "عود سيلاني"
      },
      {
        "id": "ratnapura-oud",
        "en": "Ratnapura oud",
        "ar": "عود راتنابورا"
      },
      {
        "id": "sinharaja-oud",
        "en": "Sinharaja oud",
        "ar": "عود سينهاراجا"
      },
      {
        "id": "cambodian-oud",
        "en": "Cambodian oud",
        "ar": "عود كمبودي"
      },
      {
        "id": "pursat-oud",
        "en": "Pursat oud",
        "ar": "عود بورسات"
      },
      {
        "id": "koh-kong-oud",
        "en": "Koh Kong oud",
        "ar": "عود كوه كونغ"
      },
      {
        "id": "thai-oud",
        "en": "Thai oud",
        "ar": "عود تايلندي"
      },
      {
        "id": "trat-oud",
        "en": "Trat oud",
        "ar": "عود ترات"
      },
      {
        "id": "chanthaburi-oud",
        "en": "Chanthaburi oud",
        "ar": "عود تشانثابوري"
      },
      {
        "id": "indonesian-oud",
        "en": "Indonesian oud",
        "ar": "عود إندونيسي"
      },
      {
        "id": "kalimantan-oud",
        "en": "Kalimantan oud",
        "ar": "عود كاليمانتان"
      },
      {
        "id": "malino-oud",
        "en": "Malino oud",
        "ar": "عود مالينو"
      },
      {
        "id": "merauke-oud",
        "en": "Merauke oud",
        "ar": "عود ميراوكه"
      },
      {
        "id": "jayapura-oud",
        "en": "Jayapura oud",
        "ar": "عود جايابورا"
      },
      {
        "id": "pakambera-trade-designation",
        "en": "Pakambera trade designation",
        "ar": "تسمية باكامبيرا التجارية"
      },
      {
        "id": "malaysian-oud",
        "en": "Malaysian oud",
        "ar": "عود ماليزي"
      },
      {
        "id": "puntiyana-trade-designation",
        "en": "Puntiyana trade designation",
        "ar": "تسمية بونتيانا التجارية"
      },
      {
        "id": "sabah-oud",
        "en": "Sabah oud",
        "ar": "عود صباح"
      },
      {
        "id": "terengganu-oud",
        "en": "Terengganu oud",
        "ar": "عود ترينغانو"
      },
      {
        "id": "philippine-oud",
        "en": "Philippine oud",
        "ar": "عود فلبيني"
      },
      {
        "id": "mindanao-oud",
        "en": "Mindanao oud",
        "ar": "عود مينداناو"
      },
      {
        "id": "leyte-oud",
        "en": "Leyte oud",
        "ar": "عود ليتي"
      },
      {
        "id": "agusan-oud",
        "en": "Agusan oud",
        "ar": "عود أغوسان"
      },
      {
        "id": "bangladeshi-oud",
        "en": "Bangladeshi oud",
        "ar": "عود بنغلاديشي"
      },
      {
        "id": "sylhet-oud",
        "en": "Sylhet oud",
        "ar": "عود سيلهيت"
      },
      {
        "id": "barlekha-oud",
        "en": "Barlekha oud",
        "ar": "عود بارليخا"
      },
      {
        "id": "myanmar-oud",
        "en": "Myanmar oud",
        "ar": "عود ميانمار"
      },
      {
        "id": "kachin-oud",
        "en": "Kachin oud",
        "ar": "عود كاتشين"
      },
      {
        "id": "vietnamese-oud",
        "en": "Vietnamese oud",
        "ar": "عود فيتنامي"
      },
      {
        "id": "nha-trang-oud",
        "en": "Nha Trang oud",
        "ar": "عود نها ترانغ"
      },
      {
        "id": "laotian-oud",
        "en": "Laotian oud",
        "ar": "عود لاوسي"
      },
      {
        "id": "papua-new-guinea-oud",
        "en": "Papua New Guinea oud",
        "ar": "عود بابوا غينيا الجديدة"
      },
      {
        "id": "sepik-oud",
        "en": "Sepik oud",
        "ar": "عود سيبيك"
      },
      {
        "id": "chinese-agarwood",
        "en": "Chinese agarwood",
        "ar": "عود صيني"
      },
      {
        "id": "brunei-oud",
        "en": "Brunei oud",
        "ar": "عود بروناي"
      }
    ]
  },
  {
    "id": "cuts",
    "en": "Agarwood cuts and trade grades",
    "ar": "أشكال العود ودرجاته التجارية",
    "parent": "oud-wood",
    "fields": "Dimensions, photos, seller-specific definitions, moisture and test conditions; do not infer universal grades",
    "evidence": "Documented seller terminology; independent trade references; reproducible evaluation methods",
    "types": [
      {
        "id": "muri",
        "en": "Muri",
        "ar": "موري"
      },
      {
        "id": "ball-muri",
        "en": "Ball Muri",
        "ar": "بول موري"
      },
      {
        "id": "muri-malaki",
        "en": "Muri Malaki",
        "ar": "موري ملكي"
      },
      {
        "id": "salla",
        "en": "Salla",
        "ar": "سلا"
      },
      {
        "id": "baby-salla",
        "en": "Baby Salla",
        "ar": "بيبي سلا"
      },
      {
        "id": "salla-khaas",
        "en": "Salla Khaas",
        "ar": "سلا خاص"
      },
      {
        "id": "char",
        "en": "Char",
        "ar": "شار"
      },
      {
        "id": "char-helali",
        "en": "Char Helali",
        "ar": "شار هلالي"
      },
      {
        "id": "digga",
        "en": "Digga",
        "ar": "ديغا"
      },
      {
        "id": "girmit",
        "en": "Girmit",
        "ar": "غيرميت"
      },
      {
        "id": "jura-or-zura",
        "en": "Jura or Zura",
        "ar": "جورا أو زورا"
      },
      {
        "id": "seufi-or-seyufi",
        "en": "Seufi or Seyufi",
        "ar": "سيوفي"
      },
      {
        "id": "super-grade",
        "en": "Super grade",
        "ar": "سوبر"
      },
      {
        "id": "double-super",
        "en": "Double Super",
        "ar": "دبل سوبر"
      },
      {
        "id": "triple-super",
        "en": "Triple Super",
        "ar": "تربل سوبر"
      },
      {
        "id": "khaas",
        "en": "Khaas",
        "ar": "خاص"
      },
      {
        "id": "khasal-khaas",
        "en": "Khasal Khaas",
        "ar": "خاص الخاص"
      },
      {
        "id": "malaki",
        "en": "Malaki",
        "ar": "ملكي"
      },
      {
        "id": "royal",
        "en": "Royal",
        "ar": "رويال"
      },
      {
        "id": "vip",
        "en": "VIP",
        "ar": "في آي بي"
      },
      {
        "id": "vvip",
        "en": "VVIP",
        "ar": "في في آي بي"
      },
      {
        "id": "collector-reserve",
        "en": "Collector reserve",
        "ar": "احتياطي المقتنين"
      }
    ]
  },
  {
    "id": "attar-musk",
    "en": "Attar, musk and amber",
    "ar": "العطور الزيتية والمسك والعنبر",
    "parent": "attars",
    "fields": "Natural versus compounded identity, carrier, intended use, legal origin and batch evidence",
    "evidence": "IFRA standards scope; botanical references; applicable wildlife authorities",
    "types": [
      {
        "id": "traditional-attar",
        "en": "Traditional attar",
        "ar": "عطر زيتي تقليدي"
      },
      {
        "id": "kannauj-attar",
        "en": "Kannauj attar",
        "ar": "عطر قنوج"
      },
      {
        "id": "mitti-attar",
        "en": "Mitti attar",
        "ar": "عطر التراب"
      },
      {
        "id": "shamama-attar",
        "en": "Shamama attar",
        "ar": "عطر شمامة"
      },
      {
        "id": "ruh-khus",
        "en": "Ruh Khus",
        "ar": "روح الخس"
      },
      {
        "id": "rose-attar",
        "en": "Rose attar",
        "ar": "عطر الورد"
      },
      {
        "id": "sandalwood-attar",
        "en": "Sandalwood attar",
        "ar": "عطر الصندل"
      },
      {
        "id": "mukhallat",
        "en": "Mukhallat",
        "ar": "مخلط"
      },
      {
        "id": "white-musk-accord",
        "en": "White musk accord",
        "ar": "أكورد المسك الأبيض"
      },
      {
        "id": "black-musk-accord",
        "en": "Black musk accord",
        "ar": "أكورد المسك الأسود"
      },
      {
        "id": "musk-tahara",
        "en": "Musk Tahara",
        "ar": "مسك الطهارة"
      },
      {
        "id": "egyptian-musk-accord",
        "en": "Egyptian musk accord",
        "ar": "أكورد المسك المصري"
      },
      {
        "id": "ambrette-seed-oil",
        "en": "Ambrette seed oil",
        "ar": "زيت بذور الأمبريت"
      },
      {
        "id": "macrocyclic-musks",
        "en": "Macrocyclic musks",
        "ar": "مسكات حلقية كبيرة"
      },
      {
        "id": "polycyclic-musks",
        "en": "Polycyclic musks",
        "ar": "مسكات متعددة الحلقات"
      },
      {
        "id": "amber-accord",
        "en": "Amber accord",
        "ar": "أكورد العنبر"
      },
      {
        "id": "ambergris-material",
        "en": "Ambergris material",
        "ar": "مادة العنبر الرمادي"
      },
      {
        "id": "ambergris-style-accord",
        "en": "Ambergris-style accord",
        "ar": "أكورد شبيه بالعنبر الرمادي"
      }
    ]
  },
  {
    "id": "incense",
    "en": "Bakhoor, incense and resins",
    "ar": "البخور والدخون والراتنجات",
    "parent": "bakhoor",
    "fields": "Substrate, added fragrance, moisture, intended heating method, safety instructions",
    "evidence": "Materials literature; product instructions; combustion and exposure research",
    "types": [
      {
        "id": "traditional-bakhoor",
        "en": "Traditional bakhoor",
        "ar": "بخور تقليدي"
      },
      {
        "id": "wet-bakhoor",
        "en": "Wet bakhoor",
        "ar": "بخور رطب"
      },
      {
        "id": "dry-bakhoor",
        "en": "Dry bakhoor",
        "ar": "بخور جاف"
      },
      {
        "id": "muattar-oud",
        "en": "Muattar oud",
        "ar": "عود معطر"
      },
      {
        "id": "dukhoon",
        "en": "Dukhoon",
        "ar": "دخون"
      },
      {
        "id": "mamool",
        "en": "Mamool",
        "ar": "معمول"
      },
      {
        "id": "mabsous",
        "en": "Mabsous",
        "ar": "مبسوس"
      },
      {
        "id": "incense-sticks",
        "en": "Incense sticks",
        "ar": "أعواد البخور"
      },
      {
        "id": "incense-cones",
        "en": "Incense cones",
        "ar": "مخاريط البخور"
      },
      {
        "id": "incense-powder",
        "en": "Incense powder",
        "ar": "مسحوق البخور"
      },
      {
        "id": "frankincense-resin",
        "en": "Frankincense resin",
        "ar": "لبان"
      },
      {
        "id": "myrrh-resin",
        "en": "Myrrh resin",
        "ar": "مر"
      },
      {
        "id": "benzoin-resin",
        "en": "Benzoin resin",
        "ar": "جاوي"
      },
      {
        "id": "bakhoor-fragrance-concentrate",
        "en": "Bakhoor fragrance concentrate",
        "ar": "مركز عطري للبخور"
      },
      {
        "id": "incense-fragrance-concentrate",
        "en": "Incense fragrance concentrate",
        "ar": "مركز عطري للمباخر"
      }
    ]
  },
  {
    "id": "fragrance-oils",
    "en": "Fragrance oils and application collections",
    "ar": "الزيوت العطرية حسب الاستخدام",
    "parent": "perfume-oils",
    "fields": "Intended end use, base compatibility, IFRA category where applicable, SDS and batch tests",
    "evidence": "IFRA; application-specific technical documentation; relevant regulator",
    "types": [
      {
        "id": "perfume-fragrance-oils",
        "en": "Perfume fragrance oils",
        "ar": "زيوت لصناعة العطور"
      },
      {
        "id": "designer-inspired-fragrance-oils",
        "en": "Designer-inspired fragrance oils",
        "ar": "زيوت مستوحاة من عطور المصممين"
      },
      {
        "id": "niche-inspired-fragrance-oils",
        "en": "Niche-inspired fragrance oils",
        "ar": "زيوت مستوحاة من العطور المتخصصة"
      },
      {
        "id": "candle-fragrance-oils",
        "en": "Candle fragrance oils",
        "ar": "زيوت للشموع"
      },
      {
        "id": "soap-fragrance-oils",
        "en": "Soap fragrance oils",
        "ar": "زيوت للصابون"
      },
      {
        "id": "reed-diffuser-fragrance-oils",
        "en": "Reed diffuser fragrance oils",
        "ar": "زيوت للفواحات بالعصي"
      },
      {
        "id": "room-spray-fragrance-oils",
        "en": "Room spray fragrance oils",
        "ar": "زيوت لمعطرات الغرف"
      },
      {
        "id": "linen-spray-fragrance-oils",
        "en": "Linen spray fragrance oils",
        "ar": "زيوت لمعطرات الأقمشة"
      },
      {
        "id": "laundry-fragrance-oils",
        "en": "Laundry fragrance oils",
        "ar": "زيوت للغسيل"
      },
      {
        "id": "detergent-fragrance-oils",
        "en": "Detergent fragrance oils",
        "ar": "زيوت للمنظفات"
      },
      {
        "id": "cosmetic-fragrance-oils",
        "en": "Cosmetic fragrance oils",
        "ar": "زيوت لمستحضرات التجميل"
      },
      {
        "id": "hair-fragrance-oils",
        "en": "Hair fragrance oils",
        "ar": "زيوت لتعطير الشعر"
      },
      {
        "id": "hotel-scenting-oils",
        "en": "Hotel scenting oils",
        "ar": "زيوت لتعطير الفنادق"
      },
      {
        "id": "hvac-fragrance-oils",
        "en": "HVAC fragrance oils",
        "ar": "زيوت لأنظمة التكييف"
      },
      {
        "id": "car-fragrance-oils",
        "en": "Car fragrance oils",
        "ar": "زيوت لتعطير السيارات"
      },
      {
        "id": "water-dispersible-fragrances",
        "en": "Water-dispersible fragrances",
        "ar": "عطور قابلة للتشتت في الماء"
      },
      {
        "id": "encapsulated-fragrances",
        "en": "Encapsulated fragrances",
        "ar": "عطور مغلفة مجهريا"
      },
      {
        "id": "alcohol-free-perfume-bases",
        "en": "Alcohol-free perfume bases",
        "ar": "قواعد عطور خالية من الكحول"
      },
      {
        "id": "fragrance-accords",
        "en": "Fragrance accords",
        "ar": "أكوردات عطرية"
      },
      {
        "id": "fragrance-boosters",
        "en": "Fragrance boosters",
        "ar": "معززات عطرية"
      }
    ]
  },
  {
    "id": "finished-fragrance",
    "en": "Finished perfumes and personal fragrance",
    "ar": "العطور الجاهزة والشخصية",
    "parent": "finished-perfumes",
    "fields": "Brand and manufacturer, authentic versus inspired identity, declared format and ingredients",
    "evidence": "Brand primary sources; product labels; applicable cosmetics regulator",
    "types": [
      {
        "id": "parfum",
        "en": "Parfum",
        "ar": "بارفان"
      },
      {
        "id": "extrait-de-parfum",
        "en": "Extrait de parfum",
        "ar": "مستخلص العطر"
      },
      {
        "id": "eau-de-parfum",
        "en": "Eau de parfum",
        "ar": "ماء العطر"
      },
      {
        "id": "eau-de-toilette",
        "en": "Eau de toilette",
        "ar": "ماء التواليت"
      },
      {
        "id": "eau-de-cologne",
        "en": "Eau de cologne",
        "ar": "ماء الكولونيا"
      },
      {
        "id": "perfume-oil-roll-on",
        "en": "Perfume oil roll-on",
        "ar": "عطر زيتي دوار"
      },
      {
        "id": "solid-perfume",
        "en": "Solid perfume",
        "ar": "عطر صلب"
      },
      {
        "id": "body-mist",
        "en": "Body mist",
        "ar": "رذاذ الجسم"
      },
      {
        "id": "hair-mist",
        "en": "Hair mist",
        "ar": "رذاذ الشعر"
      },
      {
        "id": "original-branded-perfumes",
        "en": "Original branded perfumes",
        "ar": "عطور أصلية بعلاماتها"
      },
      {
        "id": "inspired-finished-perfumes",
        "en": "Inspired finished perfumes",
        "ar": "عطور جاهزة مستوحاة"
      },
      {
        "id": "private-label-perfumes",
        "en": "Private-label perfumes",
        "ar": "عطور بعلامة خاصة"
      },
      {
        "id": "ready-to-bottle-perfume",
        "en": "Ready-to-bottle perfume",
        "ar": "عطر جاهز للتعبئة"
      },
      {
        "id": "perfume-testers",
        "en": "Perfume testers",
        "ar": "عينات اختبار العطور"
      },
      {
        "id": "discovery-sets",
        "en": "Discovery sets",
        "ar": "مجموعات الاكتشاف"
      },
      {
        "id": "gift-sets",
        "en": "Gift sets",
        "ar": "مجموعات الهدايا"
      },
      {
        "id": "travel-sprays",
        "en": "Travel sprays",
        "ar": "بخاخات السفر"
      }
    ]
  },
  {
    "id": "naturals",
    "en": "Natural aromatic raw materials",
    "ar": "المواد العطرية الطبيعية الخام",
    "parent": "rose-materials",
    "fields": "Botanical name, plant part, extraction, origin, lot and adulteration evidence",
    "evidence": "Botanical databases; ISO scope where relevant; peer-reviewed chemistry",
    "types": [
      {
        "id": "essential-oils",
        "en": "Essential oils",
        "ar": "زيوت أساسية"
      },
      {
        "id": "absolutes",
        "en": "Absolutes",
        "ar": "مطلقات عطرية"
      },
      {
        "id": "co2-botanical-extracts",
        "en": "CO2 botanical extracts",
        "ar": "مستخلصات نباتية بثاني أكسيد الكربون"
      },
      {
        "id": "hydrosols",
        "en": "Hydrosols",
        "ar": "مياه عطرية"
      },
      {
        "id": "rose-oil",
        "en": "Rose oil",
        "ar": "زيت الورد"
      },
      {
        "id": "rose-absolute",
        "en": "Rose absolute",
        "ar": "مطلق الورد"
      },
      {
        "id": "jasmine-absolute",
        "en": "Jasmine absolute",
        "ar": "مطلق الياسمين"
      },
      {
        "id": "sandalwood-oil",
        "en": "Sandalwood oil",
        "ar": "زيت الصندل"
      },
      {
        "id": "patchouli-oil",
        "en": "Patchouli oil",
        "ar": "زيت الباتشولي"
      },
      {
        "id": "vetiver-oil",
        "en": "Vetiver oil",
        "ar": "زيت الفيتيفر"
      },
      {
        "id": "bergamot-oil",
        "en": "Bergamot oil",
        "ar": "زيت البرغموت"
      },
      {
        "id": "lemon-oil",
        "en": "Lemon oil",
        "ar": "زيت الليمون"
      },
      {
        "id": "orange-oil",
        "en": "Orange oil",
        "ar": "زيت البرتقال"
      },
      {
        "id": "lavender-oil",
        "en": "Lavender oil",
        "ar": "زيت اللافندر"
      },
      {
        "id": "cedarwood-oil",
        "en": "Cedarwood oil",
        "ar": "زيت خشب الأرز"
      },
      {
        "id": "cinnamon-oil",
        "en": "Cinnamon oil",
        "ar": "زيت القرفة"
      },
      {
        "id": "clove-oil",
        "en": "Clove oil",
        "ar": "زيت القرنفل"
      },
      {
        "id": "geranium-oil",
        "en": "Geranium oil",
        "ar": "زيت إبرة الراعي"
      },
      {
        "id": "ylang-ylang-oil",
        "en": "Ylang ylang oil",
        "ar": "زيت الإيلنغ"
      },
      {
        "id": "labdanum-extract",
        "en": "Labdanum extract",
        "ar": "مستخلص اللابدانوم"
      },
      {
        "id": "oakmoss-extract",
        "en": "Oakmoss extract",
        "ar": "مستخلص طحلب البلوط"
      },
      {
        "id": "orris-materials",
        "en": "Orris materials",
        "ar": "مواد جذور السوسن"
      },
      {
        "id": "vanilla-extract",
        "en": "Vanilla extract",
        "ar": "مستخلص الفانيليا"
      }
    ]
  },
  {
    "id": "chemicals",
    "en": "Aroma chemicals and perfumery bases",
    "ar": "المركبات الكيميائية والقواعد العطرية",
    "parent": "perfume-oils",
    "fields": "Chemical identity, CAS where unambiguous, grade, supplier specification, hazards and use restrictions",
    "evidence": "PubChem; ECHA; IFRA; manufacturer technical sheets",
    "types": [
      {
        "id": "ambroxide-materials",
        "en": "Ambroxide materials",
        "ar": "مواد الأمبروكسيد"
      },
      {
        "id": "iso-e-super-type-materials",
        "en": "Iso E Super type materials",
        "ar": "مواد من نوع آيزو إي سوبر"
      },
      {
        "id": "methyl-dihydrojasmonate",
        "en": "Methyl dihydrojasmonate",
        "ar": "ميثيل ثنائي هيدرو جاسمونات"
      },
      {
        "id": "cashmeran-type-materials",
        "en": "Cashmeran type materials",
        "ar": "مواد من نوع كاشميران"
      },
      {
        "id": "galaxolide-type-materials",
        "en": "Galaxolide type materials",
        "ar": "مواد من نوع غالاكسوليد"
      },
      {
        "id": "habanolide-type-materials",
        "en": "Habanolide type materials",
        "ar": "مواد من نوع هابانوليد"
      },
      {
        "id": "vanillin",
        "en": "Vanillin",
        "ar": "فانيلين"
      },
      {
        "id": "ethyl-vanillin",
        "en": "Ethyl vanillin",
        "ar": "إيثيل فانيلين"
      },
      {
        "id": "aldehydes",
        "en": "Aldehydes",
        "ar": "ألدهيدات"
      },
      {
        "id": "linalool",
        "en": "Linalool",
        "ar": "لينالول"
      },
      {
        "id": "linalyl-acetate",
        "en": "Linalyl acetate",
        "ar": "أسيتات الليناليل"
      },
      {
        "id": "geraniol",
        "en": "Geraniol",
        "ar": "جيرانيول"
      },
      {
        "id": "citronellol",
        "en": "Citronellol",
        "ar": "سيترونيلول"
      },
      {
        "id": "coumarin",
        "en": "Coumarin",
        "ar": "كومارين"
      },
      {
        "id": "benzyl-acetate",
        "en": "Benzyl acetate",
        "ar": "أسيتات البنزيل"
      },
      {
        "id": "phenethyl-alcohol",
        "en": "Phenethyl alcohol",
        "ar": "كحول فينيل إيثيل"
      },
      {
        "id": "ionones",
        "en": "Ionones",
        "ar": "أيونونات"
      },
      {
        "id": "damascenones",
        "en": "Damascenones",
        "ar": "داماسكينونات"
      },
      {
        "id": "perfumery-bases",
        "en": "Perfumery bases",
        "ar": "قواعد العطور"
      },
      {
        "id": "fixative-blends",
        "en": "Fixative blends",
        "ar": "خلطات التثبيت"
      }
    ]
  },
  {
    "id": "carriers",
    "en": "Carriers, solvents and formulation ingredients",
    "ar": "المذيبات والحوامل ومكونات التركيبات",
    "parent": "perfume-oils",
    "fields": "Chemical or botanical identity, grade, formulation compatibility, intended use, safety evidence",
    "evidence": "SDS; regulator; supplier specifications; formulation references",
    "types": [
      {
        "id": "dipropylene-glycol-dpg",
        "en": "Dipropylene glycol (DPG)",
        "ar": "ثنائي بروبيلين غليكول"
      },
      {
        "id": "isopropyl-myristate-ipm",
        "en": "Isopropyl myristate (IPM)",
        "ar": "ميرستات الأيزوبروبيل"
      },
      {
        "id": "triethyl-citrate-tec",
        "en": "Triethyl citrate (TEC)",
        "ar": "سترات ثلاثي الإيثيل"
      },
      {
        "id": "perfumer-alcohol",
        "en": "Perfumer alcohol",
        "ar": "كحول العطور"
      },
      {
        "id": "benzyl-benzoate",
        "en": "Benzyl benzoate",
        "ar": "بنزوات البنزيل"
      },
      {
        "id": "jojoba-carrier-oil",
        "en": "Jojoba carrier oil",
        "ar": "زيت الجوجوبا الحامل"
      },
      {
        "id": "mct-carrier-oil",
        "en": "MCT carrier oil",
        "ar": "زيت الدهون الثلاثية متوسطة السلسلة"
      },
      {
        "id": "fractionated-coconut-oil",
        "en": "Fractionated coconut oil",
        "ar": "زيت جوز الهند المجزأ"
      },
      {
        "id": "solubilizers",
        "en": "Solubilizers",
        "ar": "مواد الإذابة"
      },
      {
        "id": "emulsifiers",
        "en": "Emulsifiers",
        "ar": "مستحلبات"
      },
      {
        "id": "antioxidants",
        "en": "Antioxidants",
        "ar": "مضادات الأكسدة"
      },
      {
        "id": "preservatives",
        "en": "Preservatives",
        "ar": "مواد حافظة"
      },
      {
        "id": "stabilizers",
        "en": "Stabilizers",
        "ar": "مواد تثبيت"
      },
      {
        "id": "deionized-water",
        "en": "Deionized water",
        "ar": "ماء منزوع الأيونات"
      },
      {
        "id": "diffuser-base",
        "en": "Diffuser base",
        "ar": "قاعدة الفواحة"
      },
      {
        "id": "soap-base",
        "en": "Soap base",
        "ar": "قاعدة الصابون"
      },
      {
        "id": "candle-wax",
        "en": "Candle wax",
        "ar": "شمع الشموع"
      },
      {
        "id": "soy-wax",
        "en": "Soy wax",
        "ar": "شمع الصويا"
      },
      {
        "id": "beeswax",
        "en": "Beeswax",
        "ar": "شمع العسل"
      },
      {
        "id": "paraffin-wax",
        "en": "Paraffin wax",
        "ar": "شمع البارافين"
      },
      {
        "id": "cotton-wicks",
        "en": "Cotton wicks",
        "ar": "فتائل قطنية"
      },
      {
        "id": "wooden-wicks",
        "en": "Wooden wicks",
        "ar": "فتائل خشبية"
      }
    ]
  },
  {
    "id": "home",
    "en": "Home, laundry and ambient scent products",
    "ar": "معطرات المنزل والغسيل والأماكن",
    "parent": "home-fragrance",
    "fields": "Finished format, substrate, operating instructions, exposure and performance evidence",
    "evidence": "Product technical documentation; applicable safety and labeling rules",
    "types": [
      {
        "id": "reed-diffusers",
        "en": "Reed diffusers",
        "ar": "فواحات بالعصي"
      },
      {
        "id": "diffuser-refills",
        "en": "Diffuser refills",
        "ar": "عبوات إعادة تعبئة الفواحات"
      },
      {
        "id": "scented-candles",
        "en": "Scented candles",
        "ar": "شموع معطرة"
      },
      {
        "id": "wax-melts",
        "en": "Wax melts",
        "ar": "شمع معطر للذوبان"
      },
      {
        "id": "room-sprays",
        "en": "Room sprays",
        "ar": "معطرات الغرف"
      },
      {
        "id": "linen-sprays",
        "en": "Linen sprays",
        "ar": "معطرات الأقمشة"
      },
      {
        "id": "fabric-refreshers",
        "en": "Fabric refreshers",
        "ar": "منعشات الأقمشة"
      },
      {
        "id": "laundry-scent-boosters",
        "en": "Laundry scent boosters",
        "ar": "معززات رائحة الغسيل"
      },
      {
        "id": "scented-detergent",
        "en": "Scented detergent",
        "ar": "منظف معطر"
      },
      {
        "id": "car-air-fresheners",
        "en": "Car air fresheners",
        "ar": "معطرات السيارات"
      },
      {
        "id": "hotel-scent-refills",
        "en": "Hotel scent refills",
        "ar": "عبوات تعطير الفنادق"
      },
      {
        "id": "hvac-scent-refills",
        "en": "HVAC scent refills",
        "ar": "عبوات تعطير التكييف"
      },
      {
        "id": "scented-sachets",
        "en": "Scented sachets",
        "ar": "أكياس عطرية"
      },
      {
        "id": "potpourri",
        "en": "Potpourri",
        "ar": "خليط نباتي معطر"
      }
    ]
  },
  {
    "id": "packaging",
    "en": "Perfume packaging and components",
    "ar": "عبوات العطور ومكوناتها",
    "parent": "perfume-packaging",
    "fields": "Capacity versus fill, closure interface, materials, compatibility, leak and transit tests",
    "evidence": "Packaging drawings; supplier specifications; transport rules where applicable",
    "types": [
      {
        "id": "glass-perfume-bottles",
        "en": "Glass perfume bottles",
        "ar": "زجاجات عطور زجاجية"
      },
      {
        "id": "crystal-perfume-bottles",
        "en": "Crystal perfume bottles",
        "ar": "زجاجات عطور كريستالية"
      },
      {
        "id": "attar-bottles",
        "en": "Attar bottles",
        "ar": "عبوات العطر الزيتي"
      },
      {
        "id": "roll-on-bottles",
        "en": "Roll-on bottles",
        "ar": "عبوات دوارة"
      },
      {
        "id": "spray-bottles",
        "en": "Spray bottles",
        "ar": "عبوات بخاخ"
      },
      {
        "id": "travel-atomizers",
        "en": "Travel atomizers",
        "ar": "بخاخات سفر"
      },
      {
        "id": "sample-vials",
        "en": "Sample vials",
        "ar": "قوارير عينات"
      },
      {
        "id": "discovery-set-packaging",
        "en": "Discovery set packaging",
        "ar": "عبوات مجموعات الاكتشاف"
      },
      {
        "id": "crimp-pumps",
        "en": "Crimp pumps",
        "ar": "مضخات كبس"
      },
      {
        "id": "screw-pumps",
        "en": "Screw pumps",
        "ar": "مضخات لولبية"
      },
      {
        "id": "spray-atomizers",
        "en": "Spray atomizers",
        "ar": "رؤوس رش"
      },
      {
        "id": "roller-balls",
        "en": "Roller balls",
        "ar": "كرات دوارة"
      },
      {
        "id": "magnetic-caps",
        "en": "Magnetic caps",
        "ar": "أغطية مغناطيسية"
      },
      {
        "id": "collars",
        "en": "Collars",
        "ar": "حلقات العبوات"
      },
      {
        "id": "stoppers",
        "en": "Stoppers",
        "ar": "سدادات"
      },
      {
        "id": "aluminum-cans",
        "en": "Aluminum cans",
        "ar": "عبوات ألمنيوم"
      },
      {
        "id": "bulk-drums",
        "en": "Bulk drums",
        "ar": "براميل بالجملة"
      },
      {
        "id": "rigid-gift-boxes",
        "en": "Rigid gift boxes",
        "ar": "صناديق هدايا صلبة"
      },
      {
        "id": "cartons",
        "en": "Cartons",
        "ar": "علب كرتونية"
      },
      {
        "id": "labels",
        "en": "Labels",
        "ar": "ملصقات"
      },
      {
        "id": "inserts",
        "en": "Inserts",
        "ar": "حشوات العبوات"
      },
      {
        "id": "diffuser-bottles",
        "en": "Diffuser bottles",
        "ar": "عبوات الفواحات"
      },
      {
        "id": "diffuser-reeds",
        "en": "Diffuser reeds",
        "ar": "عصي الفواحات"
      },
      {
        "id": "candle-jars",
        "en": "Candle jars",
        "ar": "أوعية الشموع"
      }
    ]
  },
  {
    "id": "equipment",
    "en": "Laboratory, production and scent equipment",
    "ar": "معدات المختبر والتصنيع والتعطير",
    "parent": "incense-accessories",
    "fields": "Equipment purpose, capacity, calibration, materials, operating and maintenance requirements",
    "evidence": "Manufacturer manuals; calibration standards; occupational safety guidance",
    "types": [
      {
        "id": "precision-balances",
        "en": "Precision balances",
        "ar": "موازين دقيقة"
      },
      {
        "id": "pipettes",
        "en": "Pipettes",
        "ar": "ماصات"
      },
      {
        "id": "beakers",
        "en": "Beakers",
        "ar": "كؤوس مختبرية"
      },
      {
        "id": "graduated-cylinders",
        "en": "Graduated cylinders",
        "ar": "أسطوانات مدرجة"
      },
      {
        "id": "blotter-strips",
        "en": "Blotter strips",
        "ar": "شرائط اختبار العطر"
      },
      {
        "id": "hydrodistillation-apparatus",
        "en": "Hydrodistillation apparatus",
        "ar": "أجهزة التقطير المائي"
      },
      {
        "id": "steam-distillation-equipment",
        "en": "Steam distillation equipment",
        "ar": "معدات التقطير بالبخار"
      },
      {
        "id": "copper-alembics",
        "en": "Copper alembics",
        "ar": "أنابيق نحاسية"
      },
      {
        "id": "mixing-tanks",
        "en": "Mixing tanks",
        "ar": "خزانات خلط"
      },
      {
        "id": "agitators",
        "en": "Agitators",
        "ar": "محركات خلط"
      },
      {
        "id": "filtration-equipment",
        "en": "Filtration equipment",
        "ar": "معدات الترشيح"
      },
      {
        "id": "perfume-filling-machines",
        "en": "Perfume filling machines",
        "ar": "آلات تعبئة العطر"
      },
      {
        "id": "crimping-machines",
        "en": "Crimping machines",
        "ar": "آلات الكبس"
      },
      {
        "id": "capping-machines",
        "en": "Capping machines",
        "ar": "آلات تركيب الأغطية"
      },
      {
        "id": "labeling-machines",
        "en": "Labeling machines",
        "ar": "آلات وضع الملصقات"
      },
      {
        "id": "refractometers",
        "en": "Refractometers",
        "ar": "مقاييس الانكسار"
      },
      {
        "id": "density-meters",
        "en": "Density meters",
        "ar": "مقاييس الكثافة"
      },
      {
        "id": "gc-ms-instruments",
        "en": "GC-MS instruments",
        "ar": "أجهزة كروماتوغرافيا الغاز ومطياف الكتلة"
      },
      {
        "id": "incense-charcoal",
        "en": "Incense charcoal",
        "ar": "فحم البخور"
      },
      {
        "id": "traditional-mabkhara",
        "en": "Traditional mabkhara",
        "ar": "مبخرة تقليدية"
      },
      {
        "id": "electric-incense-burners",
        "en": "Electric incense burners",
        "ar": "مباخر كهربائية"
      },
      {
        "id": "charcoal-burners",
        "en": "Charcoal burners",
        "ar": "مباخر الفحم"
      },
      {
        "id": "incense-holders",
        "en": "Incense holders",
        "ar": "حوامل البخور"
      },
      {
        "id": "nebulizing-diffusers",
        "en": "Nebulizing diffusers",
        "ar": "أجهزة نشر الرذاذ العطري"
      },
      {
        "id": "hvac-scent-machines",
        "en": "HVAC scent machines",
        "ar": "أجهزة تعطير التكييف"
      },
      {
        "id": "commercial-scent-diffusers",
        "en": "Commercial scent diffusers",
        "ar": "أجهزة تعطير تجارية"
      }
    ]
  },
  {
    "id": "collections",
    "en": "Sampling and procurement collections",
    "ar": "مجموعات العينات والتوريد",
    "parent": "sample-sets",
    "fields": "Unit basis, size, sample-to-bulk matching, lead time and documented specifications",
    "evidence": "Buyer specifications; supplier documents; trade and labeling rules",
    "types": [
      {
        "id": "oud-wood-sample-sets",
        "en": "Oud wood sample sets",
        "ar": "مجموعات عينات خشب العود"
      },
      {
        "id": "oud-oil-sample-sets",
        "en": "Oud oil sample sets",
        "ar": "مجموعات عينات دهن العود"
      },
      {
        "id": "fragrance-oil-discovery-kits",
        "en": "Fragrance oil discovery kits",
        "ar": "مجموعات اكتشاف الزيوت العطرية"
      },
      {
        "id": "perfume-making-kits",
        "en": "Perfume-making kits",
        "ar": "مجموعات صناعة العطور"
      },
      {
        "id": "raw-material-sample-kits",
        "en": "Raw material sample kits",
        "ar": "مجموعات عينات المواد الخام"
      },
      {
        "id": "bakhoor-sample-sets",
        "en": "Bakhoor sample sets",
        "ar": "مجموعات عينات البخور"
      },
      {
        "id": "bulk-fragrance-oils",
        "en": "Bulk fragrance oils",
        "ar": "زيوت عطرية بالجملة"
      },
      {
        "id": "bulk-agarwood",
        "en": "Bulk agarwood",
        "ar": "عود بالجملة"
      },
      {
        "id": "bulk-attars",
        "en": "Bulk attars",
        "ar": "عطور زيتية بالجملة"
      },
      {
        "id": "bulk-perfume-packaging",
        "en": "Bulk perfume packaging",
        "ar": "عبوات عطور بالجملة"
      },
      {
        "id": "contract-manufacturing",
        "en": "Contract manufacturing",
        "ar": "تصنيع تعاقدي"
      },
      {
        "id": "custom-fragrance-development",
        "en": "Custom fragrance development",
        "ar": "تطوير عطور مخصصة"
      },
      {
        "id": "private-label-manufacturing",
        "en": "Private-label manufacturing",
        "ar": "تصنيع بعلامة خاصة"
      },
      {
        "id": "preorder-sourcing",
        "en": "Preorder sourcing",
        "ar": "توريد بالطلب المسبق"
      },
      {
        "id": "mixology-supplies",
        "en": "Mixology supplies",
        "ar": "مستلزمات تركيب العطور"
      }
    ]
  }
];
export const productTypeCount = productTypeGroups.reduce((n, group) => n + group.types.length, 0);
