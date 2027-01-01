// Safe storage wrapper
    const safeStorage = {
      get(key, fallback) {
        try {
          const val = localStorage.getItem(key);
          return val ? JSON.parse(val) : fallback;
        } catch { return fallback; }
      },
      set(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
      }
    };

    const IMG_MAP = {
      heroFlatlay: "images/hero_flatlay.jpg",
      goldPair: "images/real_gold.jpg",
      boxMetallic: "images/metallic_box.jpg",
      navyVelvet: "images/navy_velvet.jpg",
      redVelvet: "images/red_velvet.jpg",
      greenVelvet: "images/green_velvet.jpg",
      blackVelvet: "images/black_velvet.jpg",
      pinkVelvet: "images/pink_velvet.jpg",
      haldiYellow: "images/haldi_yellow.jpg",
      pinkStone: "images/pink_stone.jpg",
      rubyFloral: "images/ruby_floral.jpg",
      ivoryGlass: "images/ivory_glass.jpg",
      silverShimmer: "images/silver_ad.jpg",
      tricolor: "images/tricolor.jpg",
      blackGoldWine: "images/black_gold_wine.jpg",
      ivoryKadas: "images/ivory_kadas.jpg",
      rubyDot: "images/ruby_dot.jpg",
      multiShimmer: "images/multi_shimmer.jpg",
      rainbowFloral: "images/rainbow_floral.jpg",
      peachPearl: "images/peach_pearl_velvet.jpg",
      peacockTeal: "images/peacock_teal_kundan.jpg",
      maroonMirror: "images/maroon_mirror_work.jpg",
      lavenderPearl: "images/lavender_pearl.jpg",
      plumVelvet: "images/plum_velvet.jpg",
      burntOrange: "images/burnt_orange_glass.jpg",
      mintPearl: "images/mint_pearl_glass.jpg",
      roseGoldShimmer: "images/rose_gold_shimmer.jpg",
      sapphireMirror: "images/sapphire_mirror.jpg",
      redPlainVelvet: "images/red_plain_velvet.jpg",
      emeraldGoldEdit: "images/emerald_gold_edit.jpg",
      partyGoldSilver: "images/party_gold_silver_pair.jpg"
    };

    const DEFAULT_PRODUCTS = [
      { id: "real-gold-pair", nameEn: "Black, Gold & Wine Real Gold Set", nameHi: "ब्लैक, गोल्ड व वाइन असली गोल्ड सेट", cat: "gold", unitEn: "Full Box · Real Gold Work", unitHi: "पूरा बॉक्स · असली गोल्ड वर्क", price: 949, colors: ["black", "gold", "red"], img: IMG_MAP.blackGoldWine, inStock: true, premium: true },
      { id: "red-green-gold-work", nameEn: "Red & Green Real Gold Work Set", nameHi: "लाल व हरा असली गोल्ड वर्क सेट", cat: "gold", unitEn: "Set of 8 · Real Gold Foil", unitHi: "8 का सेट · असली गोल्ड फॉइल", price: 899, colors: ["red", "green", "gold"], img: IMG_MAP.goldPair, inStock: true, premium: true },
      { id: "emerald-gold-heirloom", nameEn: "Emerald & Gold Kundan Edit", nameHi: "हरा व गोल्ड कुंदन एडिट", cat: "gold", unitEn: "Set of 12 · Gold Filigree & Pearl", unitHi: "12 का सेट · गोल्ड कुंदन व मोती", price: 799, colors: ["green", "gold", "white"], img: IMG_MAP.emeraldGoldEdit, inStock: true, premium: true },
      { id: "metallic-box", nameEn: "Gold, Black & Maroon Box Set", nameHi: "गोल्ड, ब्लैक व मैरून बॉक्स सेट", cat: "gold", unitEn: "Full Box · 24 pcs", unitHi: "पूरा बॉक्स · 24 चूड़ियाँ", price: 399, colors: ["gold", "black", "red"], img: IMG_MAP.boxMetallic, inStock: true, premium: false },
      { id: "navy-velvet", nameEn: "Royal Navy Velvet (Gold Dot)", nameHi: "रॉयल नेवी वेलवेट (गोल्डन डॉट)", cat: "velvet", unitEn: "1 Dozen · 12 pcs", unitHi: "1 दर्जन · 12 चूड़ियाँ", price: 140, colors: ["blue", "gold"], img: IMG_MAP.navyVelvet, inStock: true, premium: false },
      { id: "red-velvet", nameEn: "Bridal Red Velvet (Gold Dot)", nameHi: "ब्राइडल लाल वेलवेट (गोल्डन डॉट)", cat: "velvet", unitEn: "1 Dozen · 12 pcs", unitHi: "1 दर्जन · 12 चूड़ियाँ", price: 140, colors: ["red", "gold"], img: IMG_MAP.redVelvet, inStock: true, premium: false },
      { id: "green-velvet", nameEn: "Forest Green Velvet (Gold Dot)", nameHi: "हरा वेलवेट (गोल्डन डॉट)", cat: "velvet", unitEn: "1 Dozen · 12 pcs", unitHi: "1 दर्जन · 12 चूड़ियाँ", price: 140, colors: ["green", "gold"], img: IMG_MAP.greenVelvet, inStock: true, premium: false },
      { id: "pink-velvet", nameEn: "Rani Pink Velvet (Gold Dot)", nameHi: "रानी पिंक वेलवेट (गोल्डन डॉट)", cat: "velvet", unitEn: "1 Dozen · 12 pcs", unitHi: "1 दर्जन · 12 चूड़ियाँ", price: 140, colors: ["pink", "gold"], img: IMG_MAP.pinkVelvet, inStock: true, premium: false },
      { id: "haldi-yellow-velvet", nameEn: "Haldi Yellow Velvet (Gold Dot)", nameHi: "हल्दी पीला वेलवेट (गोल्डन डॉट)", cat: "velvet", unitEn: "1 Dozen · Haldi Special", unitHi: "1 दर्जन · हल्दी स्पेशल", price: 140, colors: ["yellow", "gold"], img: IMG_MAP.haldiYellow, inStock: true, premium: false },
      { id: "red-plain", nameEn: "Plain Bridal Red Velvet", nameHi: "प्लेन लाल वेलवेट चूड़ियाँ", cat: "velvet", unitEn: "1 Dozen · Plush Matte Finish", unitHi: "1 दर्जन · मैट वेलवेट फिनिश", price: 110, colors: ["red"], img: IMG_MAP.redPlainVelvet, inStock: true, premium: false },
      { id: "black-velvet", nameEn: "Classic Matte Black Velvet", nameHi: "क्लासिक मैट ब्लैक वेलवेट", cat: "velvet", unitEn: "1 Dozen · 12 pcs", unitHi: "1 दर्जन · 12 चूड़ियाँ", price: 99, colors: ["black"], img: IMG_MAP.blackVelvet, inStock: true, premium: false },
      { id: "pink-stone", nameEn: "Rani Pink Twin-Stone Bangles", nameHi: "रानी पिंक स्टोन वर्क चूड़ियाँ", cat: "stone", unitEn: "Set of 4 · Glass & Stones", unitHi: "4 का सेट · कांच और स्टोन", price: 249, colors: ["pink", "white"], img: IMG_MAP.pinkStone, inStock: true, premium: false },
      { id: "ruby-floral", nameEn: "Ruby Red Floral Cut-Glass", nameHi: "रूबी रेड फ्लोरल कट-ग्लास", cat: "stone", unitEn: "Set of 4 · Gold Floral Stone", unitHi: "4 का सेट · गोल्डन फूल स्टोन", price: 229, colors: ["red", "gold"], img: IMG_MAP.rubyFloral, inStock: true, premium: false },
      { id: "silver-shimmer", nameEn: "Silver AD Shimmer Stack", nameHi: "सिल्वर AD शिमर स्टोन सेट", cat: "stone", unitEn: "1 Dozen · Party Sparkle", unitHi: "1 दर्जन · पार्टी चमक", price: 299, colors: ["white", "black", "blue", "pink"], img: IMG_MAP.silverShimmer, inStock: true, premium: false },
      { id: "ivory-glass", nameEn: "Clear Ivory Gold-Stripe Glass", nameHi: "क्लियर आइवरी गोल्ड-स्ट्राइप कांच", cat: "glass", unitEn: "1 Dozen · Textured Glass", unitHi: "1 दर्जन · डिज़ाइनर कांच", price: 179, colors: ["white", "gold"], img: IMG_MAP.ivoryGlass, inStock: true, premium: false },
      { id: "tricolor-festive", nameEn: "Red-Yellow-Green Festive Set", nameHi: "लाल-पीला-हरा फेस्टिव सेट", cat: "festive", unitEn: "Set of 24 · Pooja & Wedding", unitHi: "24 का सेट · पूजा और शादी", price: 219, colors: ["red", "yellow", "green"], img: IMG_MAP.tricolor, inStock: true, premium: false },
      { id: "ivory-carved-kadas", nameEn: "Champagne Carved Stone Kadas", nameHi: "शैम्पेन कार्व्ड स्टोन कड़े", cat: "stone", unitEn: "Set of 4 · Carved & Stone Work", unitHi: "4 का सेट · कार्व्ड व स्टोन वर्क", price: 379, colors: ["white", "gold"], img: IMG_MAP.ivoryKadas, inStock: true, premium: false },
      { id: "ruby-micro-stone", nameEn: "Ruby Red Double-Dot Stone Stack", nameHi: "रूबी रेड माइक्रो-स्टोन सेट", cat: "stone", unitEn: "1 Dozen · Double-Dot Stones", unitHi: "1 दर्जन · डबल-डॉट स्टोन", price: 249, colors: ["red", "gold", "white"], img: IMG_MAP.rubyDot, inStock: true, premium: false },
      { id: "multi-shimmer-stack", nameEn: "Multicolor Shimmer Stone Stack", nameHi: "मल्टीकलर शिमर स्टोन सेट", cat: "stone", unitEn: "Full Stack · Party Sparkle", unitHi: "पूरा सेट · पार्टी चमक", price: 289, colors: ["green", "pink", "yellow", "gold"], img: IMG_MAP.multiShimmer, inStock: true, premium: false },
      { id: "rainbow-floral-glass", nameEn: "Rainbow Floral Cut-Glass Set", nameHi: "रेनबो फ्लोरल कट-ग्लास सेट", cat: "glass", unitEn: "Set of 12 · Floral Stones", unitHi: "12 का सेट · फ्लोरल स्टोन", price: 269, colors: ["red", "green", "pink", "blue", "yellow"], img: IMG_MAP.rainbowFloral, inStock: true, premium: false },
      { id: "peach-pearl-velvet", nameEn: "Pastel Peach & Pearl Velvet", nameHi: "पेस्टल पीच व मोती वेलवेट", cat: "velvet", unitEn: "1 Dozen · Pearl Border Finish", unitHi: "1 दर्जन · मोती बॉर्डर फिनिश", price: 169, colors: ["pink", "white", "gold"], img: IMG_MAP.peachPearl, inStock: true, premium: false },
      { id: "peacock-teal-kundan", nameEn: "Peacock Teal Kundan Glass", nameHi: "मोरपंखी टील कुंदन कांच", cat: "glass", unitEn: "Set of 12 · Kundan & Gold Rim", unitHi: "12 का सेट · कुंदन व गोल्ड बॉर्डर", price: 279, colors: ["blue", "green", "gold"], img: IMG_MAP.peacockTeal, inStock: true, premium: false },
      { id: "maroon-mirror-festive", nameEn: "Maroon Mirror-Work Festive Set", nameHi: "मैरून मिरर-वर्क फेस्टिव सेट", cat: "festive", unitEn: "Set of 8 · Hand Mirror Work", unitHi: "8 का सेट · असली मिरर वर्क", price: 369, colors: ["red", "gold"], img: IMG_MAP.maroonMirror, inStock: true, premium: false },
      { id: "lavender-pearl-velvet", nameEn: "Lavender Pearl Velvet Set", nameHi: "लैवेंडर मोती वेलवेट सेट", cat: "velvet", unitEn: "1 Dozen · Pastel Lilac Pearl", unitHi: "1 दर्जन · पेस्टल लैवेंडर मोती", price: 169, colors: ["pink", "white"], img: IMG_MAP.lavenderPearl, inStock: true, premium: false },
      { id: "royal-plum-velvet", nameEn: "Royal Plum Velvet (Gold Dot)", nameHi: "रॉयल प्लम वेलवेट (गोल्डन डॉट)", cat: "velvet", unitEn: "1 Dozen · Deep Wine Purple", unitHi: "1 दर्जन · गहरा वाइन पर्पल", price: 149, colors: ["pink", "red", "gold"], img: IMG_MAP.plumVelvet, inStock: true, premium: false },
      { id: "burnt-orange-glass", nameEn: "Tangerine Orange Floral Glass", nameHi: "ऑरेंज फ्लोरल कांच चूड़ियाँ", cat: "glass", unitEn: "Set of 12 · Amber Stone Work", unitHi: "12 का सेट · एम्बर स्टोन वर्क", price: 219, colors: ["yellow", "red", "gold"], img: IMG_MAP.burntOrange, inStock: true, premium: false },
      { id: "mint-pearl-glass", nameEn: "Mint Pistachio Pearl Glass", nameHi: "मिंट पिस्ता मोती कांच सेट", cat: "glass", unitEn: "Set of 12 · Pastel Pearl Rim", unitHi: "12 का सेट · पेस्टल मोती बॉर्डर", price: 239, colors: ["green", "white", "gold"], img: IMG_MAP.mintPearl, inStock: true, premium: false },
      { id: "rose-gold-shimmer", nameEn: "Rose Gold Shimmer Cut-Glass", nameHi: "रोज़ गोल्ड शिमर कट-ग्लास", cat: "stone", unitEn: "1 Dozen · Blush Copper Sparkle", unitHi: "1 दर्जन · रोज़ गोल्ड चमक", price: 299, colors: ["pink", "gold", "white"], img: IMG_MAP.roseGoldShimmer, inStock: true, premium: false },
      { id: "sapphire-mirror-festive", nameEn: "Royal Sapphire Mirror Set", nameHi: "सैफायर ब्लू मिरर फेस्टिव सेट", cat: "festive", unitEn: "Set of 8 · Hand Mirror Work", unitHi: "8 का सेट · असली मिरर वर्क", price: 349, colors: ["blue", "gold"], img: IMG_MAP.sapphireMirror, inStock: true, premium: false },
      { id: "party-gold-silver", nameEn: "Antique Gold & Silver Cut-Glass", nameHi: "एंटीक गोल्ड व सिल्वर कट-ग्लास", cat: "glass", unitEn: "Set of 6 · Two-Tone Shimmer", unitHi: "6 का सेट · गोल्ड-सिल्वर चमक", price: 249, colors: ["gold", "white", "black"], img: IMG_MAP.partyGoldSilver, inStock: true, premium: false }
    ];

    const I18N = {
      en: {
        brandSub: "Firozabad Bangles · Authentic Craft",
        navCollection: "Collection",
        navTray: "Bridal Tray",
        trayTitle: "Complete Bridal Tray Combo",
        trayDesc: "Build your own 6-set or 12-set bridal bangle box! Tap bangles below to fill your tray and unlock an instant combo discount.",
        trayOrig: "Items Subtotal",
        trayFinal: "Combo Tray Price",
        trayAddBtn: "+ Add Bridal Tray Combo",
        trayClearBtn: "Clear",
        navMatcher: "Match Outfit",
        navSize: "Size Guide",
        ownerBtn: "Shopkeeper",
        bagBtn: "Bag",
        heroEyebrow: "✨ Handcrafted in Firozabad · Boutique Lookbook",
        heroTitle: "Everyday velvet to heirloom real gold bangles.",
        heroDesc: "Pick your favorite colour, match with your saree or suit, choose your size, and order directly on WhatsApp in seconds — no login needed.",
        heroCta1: "Explore Bangles",
        heroCta2: "Match With Outfit",
        trust1: "Curated Firozabad Designs",
        trust2: "Real Gold Work Available",
        trust3: "Safe Bubble-Wrap Packing",
        trust4: "Easy WhatsApp Ordering",
        heroTag1: "Festive & Bridal Display",
        heroTag2: "Real Gold Work",
        heroTag3: "Stone & AD Shimmer",
        goldBadge: "★ SIGNATURE PREMIUM COLLECTION",
        goldTitle: "Black, Gold & Wine Real Gold Work Set",
        goldDesc: "Our signature etched black, antique gold, and deep wine glass bangle set with authentic real gold work. Hand-finished for weddings and festive occasions — priced higher because of the genuine gold detailing.",
        goldCta: "+ Add Signature Set",
        colTitle: "Browse Our Collection",
        colDesc: "Tap a category below, pick your bangle size (2.2 – 2.8), and add to your bag.",
        matchTitle: "Match With Your Saree or Suit",
        matchDesc: "Tap your outfit colour and we'll instantly show the best matching bangles from our stock.",
        sizeTip: "Lay your best-fitting old bangle flat on a scale and measure straight across the inside edge.",
        sizeTitle: "Easy Bangle Size Guide",
        sizeSub: "Not sure about your size? Match your inside diameter below:",
        contactHead: "Talk to Shopkeeper Directly",
        footerTag: "Handcrafted Bangles · Firozabad, Uttar Pradesh",
        footerNote: "Demo Storefront · Prices & Stock editable in Shopkeeper Mode (PIN: 1234)",
        bagTitle: "Your Bangle Bag",
        nameLabel: "Your Name *",
        phoneLabel: "Phone / WhatsApp Number *",
        cityLabel: "Full Address / City & Pincode *",
        totalLabel: "Total",
        waBtn: "Order on WhatsApp",
        copyOrderBtn: "Copy Order Message",
        ownerTitle: "Shopkeeper Panel (Owner Mode)",
        addBtn: "+ Add",
        outOfStock: "Out of Stock",
        inStock: "In Stock",
        sizeWord: "Size",
        emptyBag: "Your bag is empty. Pick your favorite bangles!",
        premiumTag: "Real Gold Work"
      },
      hi: {
        brandSub: "फिरोज़ाबाद की चूड़ियाँ · असली कारीगरी",
        navCollection: "कलेक्शन",
        navTray: "ब्राइडल ट्रे",
        trayTitle: "कम्प्लीट ब्राइडल ट्रे कॉम्बो",
        trayDesc: "अपना खुद का 6 या 12 सेट वाला ब्राइडल बॉक्स बनाएँ! नीचे टैप करके ट्रे भरें और तुरंत कॉम्बो छूट पाएँ।",
        trayOrig: "चूड़ियों का कुल दाम",
        trayFinal: "कॉम्बो ट्रे कीमत",
        trayAddBtn: "+ ब्राइडल ट्रे कॉम्बो जोड़ें",
        trayClearBtn: "साफ़ करें",
        navMatcher: "ड्रेस मैच करें",
        navSize: "साइज़ गाइड",
        ownerBtn: "दुकानदार",
        bagBtn: "बैग",
        heroEyebrow: "✨ फिरोज़ाबाद का प्रीमियम चूड़ी कलेक्शन",
        heroTitle: "रोज़ाना वेलवेट से लेकर असली गोल्ड वर्क कंगन तक।",
        heroDesc: "अपना पसंदीदा रंग चुनें, साड़ी या सूट से मैच करें, साइज़ चुनें और बिना लॉगिन के सीधे व्हाट्सऐप पर ऑर्डर भेजें।",
        heroCta1: "चूड़ियाँ देखें",
        heroCta2: "साड़ी से मैच करें",
        trust1: "फिरोज़ाबाद के चुनिंदा डिज़ाइन",
        trust2: "असली गोल्ड वर्क उपलब्ध",
        trust3: "सुरक्षित बबल-रैप पैकिंग",
        trust4: "आसान व्हाट्सऐप ऑर्डर",
        heroTag1: "फेस्टिव और ब्राइडल सेट",
        heroTag2: "असली गोल्ड वर्क",
        heroTag3: "स्टोन और AD चमक",
        goldBadge: "★ सिग्नेचर प्रीमियम कलेक्शन",
        goldTitle: "ब्लैक, गोल्ड व वाइन असली गोल्ड वर्क सेट",
        goldDesc: "शादी, करवा चौथ और त्योहारों के लिए खास असली गोल्डन काम वाली कांच की चूड़ियाँ। असली गोल्ड फिनिश और बारीक काम के कारण इनका दाम सामान्य सेट से ज़्यादा है।",
        goldCta: "+ सिग्नेचर सेट जोड़ें",
        colTitle: "हमारा कलेक्शन देखें",
        colDesc: "नीचे कैटेगरी चुनें, अपनी चूड़ी का साइज़ (2.2 – 2.8) चुनें और बैग में जोड़ें।",
        matchTitle: "साड़ी या सूट के रंग से मैच करें",
        matchDesc: "अपनी ड्रेस का रंग चुनें और तुरंत देखें कौन सी चूड़ियाँ सबसे अच्छी लगेंगी।",
        sizeTip: "अपनी सही फिटिंग वाली पुरानी चूड़ी को स्केल पर रखकर अंदर का सीधा नाप देखें।",
        sizeTitle: "आसान चूड़ी साइज़ गाइड",
        sizeSub: "अगर साइज़ समझ न आए, तो नीचे नाप मिला लें:",
        contactHead: "दुकानदार से सीधे बात करें",
        footerTag: "हाथ से बनी चूड़ियाँ · फिरोज़ाबाद, उत्तर प्रदेश",
        footerNote: "डेमो वेबसाइट · दुकानदार मोड में दाम व स्टॉक बदलें (PIN: 1234)",
        bagTitle: "आपका चूड़ी बैग",
        nameLabel: "आपका नाम *",
        phoneLabel: "फ़ोन / व्हाट्सऐप नंबर *",
        cityLabel: "पूरा पता / शहर और पिनकोड *",
        totalLabel: "कुल दाम",
        waBtn: "व्हाट्सऐप पर ऑर्डर करें",
        copyOrderBtn: "ऑर्डर मैसेज कॉपी करें",
        ownerTitle: "दुकानदार पैनल (ओनर मोड)",
        addBtn: "+ जोड़ें",
        outOfStock: "स्टॉक खत्म",
        inStock: "उपलब्ध",
        sizeWord: "साइज़",
        emptyBag: "बैग खाली है — अपनी पसंदीदा चूड़ियाँ जोड़ें!",
        premiumTag: "असली गोल्ड वर्क"
      }
    };

    const CATEGORIES = [
      { id: "all", en: "All Bangles", hi: "सभी चूड़ियाँ" },
      { id: "gold", en: "Real Gold Work", hi: "असली गोल्ड वर्क" },
      { id: "velvet", en: "Velvet", hi: "वेलवेट" },
      { id: "stone", en: "Stone Work", hi: "स्टोन वर्क" },
      { id: "glass", en: "Glass", hi: "कांच" },
      { id: "festive", en: "Festive Sets", hi: "फेस्टिव सेट" }
    ];

    const SWATCHES = [
      { id: "red", en: "Red", hi: "लाल", hex: "#B91C2B" },
      { id: "green", en: "Green", hi: "हरा", hex: "#14532D" },
      { id: "pink", en: "Rani Pink", hi: "रानी पिंक", hex: "#C21872" },
      { id: "blue", en: "Navy Blue", hi: "नेवी ब्लू", hex: "#172554" },
      { id: "gold", en: "Gold", hi: "गोल्डन", hex: "#C89B3C" },
      { id: "black", en: "Black", hi: "काला", hex: "#1F1F24" },
      { id: "yellow", en: "Yellow", hi: "पीला", hex: "#D4A017" },
      { id: "white", en: "White / Ivory", hi: "सफ़ेद / आइवरी", hex: "#F4EFE6" }
    ];

    const SIZES = ["2.2", "2.4", "2.6", "2.8"];
    const OWNER_PIN = "1234";

    let lang = safeStorage.get("kangana_lang", "en");
    let products = safeStorage.get("kangana_products_v7", DEFAULT_PRODUCTS);
    let bag = safeStorage.get("kangana_bag_v1", []);
    let activeCat = "all";
    let activeColor = "red";
    let selectedSize = {}; // productId -> size
    let ownerUnlocked = false;
    let trayCapacity = 6;
    let traySlots = Array(6).fill(null);

    const $ = (id) => document.getElementById(id);
    const t = (k) => I18N[lang][k] || I18N.en[k] || k;
    const catLabel = (catId) => {
      const c = CATEGORIES.find((x) => x.id === catId);
      return c ? c[lang] : catId;
    };

    function showToast(msg) {
      const wrap = $("toastWrap");
      const el = document.createElement("div");
      el.className = "toast";
      el.textContent = msg;
      wrap.appendChild(el);
      setTimeout(() => el.remove(), 2300);
    }

    function applyLang() {
      document.documentElement.lang = lang;
      $("brandName").textContent = lang === "hi" ? "कंगना" : "Kangana";
      $("footerBrand").textContent = lang === "hi" ? "कंगना" : "Kangana";
      $("langEn").classList.toggle("active", lang === "en");
      $("langHi").classList.toggle("active", lang === "hi");
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
      });
      renderFilters();
      renderProducts();
      renderSwatches();
      renderTrayBuilder();
      renderMatches();
      renderBag();
      if ($("ownerModal").classList.contains("open")) renderOwnerPanel();
    }

    function renderFilters() {
      $("filterBar").innerHTML = CATEGORIES.map((c) => `
        <button type="button" class="filter-pill ${activeCat === c.id ? "active" : ""}" data-cat="${c.id}">
          ${c[lang]}
        </button>
      `).join("");
    }

    function productCardHtml(p) {
      const title = lang === "hi" ? (p.nameHi || p.nameEn) : p.nameEn;
      const unit = lang === "hi" ? (p.unitHi || p.unitEn) : p.unitEn;
      const curSize = selectedSize[p.id] || "2.4";
      return `
        <article class="product-card" data-pid="${p.id}">
          <div class="card-img-wrap">
            <img src="${p.img}" alt="${title}" loading="lazy">
            <span class="card-badge ${p.premium ? "premium" : ""}">${p.premium ? t("premiumTag") : catLabel(p.cat)}</span>
            ${p.inStock ? "" : `<div class="oos-overlay"><span>${t("outOfStock")}</span></div>`}
          </div>
          <div class="card-body">
            <div class="card-title serif">${title}</div>
            <div class="card-meta">${unit}</div>
            <div class="size-row">
              <span class="size-label">${t("sizeWord")}:</span>
              ${SIZES.map((s) => `
                <button type="button" class="size-chip ${curSize === s ? "active" : ""}" data-size-pid="${p.id}" data-size="${s}">${s}</button>
              `).join("")}
            </div>
            <div class="card-foot">
              <span class="card-price">₹${p.price}</span>
              <button type="button" class="add-btn" data-add="${p.id}" ${p.inStock ? "" : "disabled"}>
                ${p.inStock ? t("addBtn") : t("outOfStock")}
              </button>
            </div>
          </div>
        </article>
      `;
    }

    function renderProducts() {
      const goldItem = products.find((p) => p.id === "real-gold-pair");
      if (goldItem) $("signatureGoldPrice").textContent = `₹${goldItem.price}`;

      const list = activeCat === "all" ? products : products.filter((p) => p.cat === activeCat);
      $("productGrid").innerHTML = list.map(productCardHtml).join("");
    }

    function renderSwatches() {
      $("swatchBar").innerHTML = SWATCHES.map((s) => `
        <button type="button" class="swatch-btn ${activeColor === s.id ? "active" : ""}" data-swatch="${s.id}">
          <span class="swatch-dot" style="background:${s.hex};"></span>
          <span>${s[lang]}</span>
        </button>
      `).join("");
    }

    
    function getTrayDiscountPct() {
      return trayCapacity === 12 ? 0.15 : 0.10;
    }

    function renderTrayBuilder() {
      const slotsEl = $("traySlotsGrid");
      const pickerEl = $("trayPickerGrid");
      if (!slotsEl || !pickerEl) return;

      const discPct = getTrayDiscountPct();
      const discWord = trayCapacity === 12 ? "15%" : "10%";
      $("traySize6").classList.toggle("active", trayCapacity === 6);
      $("traySize12").classList.toggle("active", trayCapacity === 12);
      $("traySize6").textContent = lang === "hi" ? "6-सेट ट्रे (10% छूट)" : "6-Set Tray (10% OFF)";
      $("traySize12").textContent = lang === "hi" ? "12-सेट ट्रे (15% छूट)" : "12-Set Tray (15% OFF)";
      $("traySaveBadge").textContent = lang === "hi" ? "6 पर 10% छूट · 12 पर 15% छूट" : "Save 10% on 6 · 15% on 12";
      $("trayDiscLabel").textContent = lang === "hi" ? `कॉम्बो छूट (${discWord})` : `Combo Discount (${discWord} OFF)`;

      const filled = traySlots.filter(Boolean);
      $("trayCounter").textContent = `${filled.length} / ${trayCapacity} ${lang === "hi" ? "भरे" : "filled"}`;

      slotsEl.innerHTML = traySlots.map((item, idx) => {
        if (!item) {
          return `<div class="tray-slot"><span>${lang === "hi" ? `सेट ${idx + 1}` : `Slot ${idx + 1}`}</span></div>`;
        }
        const title = lang === "hi" ? (item.nameHi || item.nameEn) : item.nameEn;
        return `
          <div class="tray-slot filled" title="${title}">
            <img src="${item.img}" alt="${title}">
            <button type="button" class="tray-slot-remove" data-tray-remove="${idx}" aria-label="Remove">✕</button>
          </div>
        `;
      }).join("");

      const subtotal = filled.reduce((sum, x) => sum + x.price, 0);
      const discount = Math.round(subtotal * discPct);
      const finalPrice = Math.max(0, subtotal - discount);
      $("traySubtotal").textContent = `₹${subtotal}`;
      $("trayDiscount").textContent = `−₹${discount}`;
      $("trayFinalPrice").textContent = `₹${finalPrice}`;

      pickerEl.innerHTML = products.filter((p) => p.inStock).map((p) => {
        const title = lang === "hi" ? (p.nameHi || p.nameEn) : p.nameEn;
        return `
          <button type="button" class="tray-pick-btn" data-tray-pick="${p.id}">
            <img src="${p.img}" alt="${title}" loading="lazy">
            <div class="tray-pick-meta">
              <span class="tray-pick-name">${title}</span>
              <span class="tray-pick-price">₹${p.price} · +</span>
            </div>
          </button>
        `;
      }).join("");
    }

    function renderMatches() {
      const matches = products.filter((p) => (p.colors || []).includes(activeColor) && p.inStock).slice(0, 4);
      $("matchGrid").innerHTML = matches.length
        ? matches.map(productCardHtml).join("")
        : `<p style="color:var(--muted); font-size:14px;">No in-stock matches right now.</p>`;
    }

    function addToBag(pid) {
      const prod = products.find((p) => p.id === pid);
      if (!prod || !prod.inStock) return;
      const size = selectedSize[pid] || "2.4";
      const existing = bag.find((i) => i.id === pid && i.size === size);
      if (existing) existing.qty += 1;
      else bag.push({ id: pid, size, qty: 1 });
      safeStorage.set("kangana_bag_v1", bag);
      renderBag();
      showToast(lang === "hi" ? "बैग में जुड़ गया ♡" : "Added to your bag ♡");
    }

    function renderBag() {
      const count = bag.reduce((s, i) => s + i.qty, 0);
      $("bagCount").textContent = count;
      if (!bag.length) {
        $("bagItems").innerHTML = `<p style="text-align:center; color:var(--muted); padding:32px 0; font-size:14px;">${t("emptyBag")}</p>`;
        $("bagTotal").textContent = "₹0";
        return;
      }
      let total = 0;
      $("bagItems").innerHTML = bag.map((item, idx) => {
        const p = item.isCombo ? null : products.find((x) => x.id === item.id);
        if (!item.isCombo && !p) return "";
        const unitPrice = item.isCombo ? item.price : p.price;
        const lineTotal = unitPrice * item.qty;
        total += lineTotal;
        const title = item.isCombo ? (lang === "hi" ? item.titleHi : item.titleEn) : (lang === "hi" ? (p.nameHi || p.nameEn) : p.nameEn);
        const img = item.isCombo ? item.img : p.img;
        const sub = item.isCombo
          ? `${t("sizeWord")}: ${item.size} · ${item.meta} · ₹${unitPrice}`
          : `${t("sizeWord")}: ${item.size} · ₹${unitPrice}`;
        return `
          <div class="cart-item">
            <img src="${img}" alt="${title}">
            <div>
              <div class="cart-item-title">${title}</div>
              <div class="cart-item-sub">${sub}</div>
              <div class="qty-row">
                <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1">−</button>
                <span style="font-weight:700; font-size:13px;">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1">+</button>
              </div>
            </div>
            <strong style="color:var(--maroon); font-size:14px;">₹${lineTotal}</strong>
          </div>
        `;
      }).join("");
      $("bagTotal").textContent = `₹${total}`;
    }

    function validateCustomerDetails() {
      const name = ($("custName").value || "").trim();
      const phone = ($("custPhone")?.value || "").replace(/\D/g, "");
      const address = ($("custCity").value || "").trim();

      if (!name) {
        showToast(lang === "hi" ? "कृपया अपना नाम लिखें।" : "Please enter your name.");
        $("custName").focus();
        return null;
      }
      if (phone.length < 10) {
        showToast(lang === "hi" ? "कृपया सही 10 अंकों का फ़ोन नंबर लिखें।" : "Please enter a valid 10-digit phone number.");
        $("custPhone")?.focus();
        return null;
      }
      if (address.length < 6) {
        showToast(lang === "hi" ? "कृपया अपना पूरा पता लिखें।" : "Please enter your full address.");
        $("custCity").focus();
        return null;
      }
      return { name, phone, address };
    }

    function buildOrderText(details, orderId) {
      if (!bag.length) return "";
      const name = details ? details.name : ($("custName").value || "").trim();
      const phone = details ? details.phone : ($("custPhone")?.value || "").trim();
      const address = details ? details.address : ($("custCity").value || "").trim();
      let total = 0;
      const lines = [orderId ? `Namaste! New order *#${orderId}* from *Kangana*:` : "Namaste! I'd like to order from *Kangana*:"];
      bag.forEach((item) => {
        if (item.isCombo) {
          const lineTotal = item.price * item.qty;
          total += lineTotal;
          lines.push(`• ${item.titleEn} (Size ${item.size}) × ${item.qty} = ₹${lineTotal}\n  Items: ${item.meta}`);
          return;
        }
        const p = products.find((x) => x.id === item.id);
        if (!p) return;
        const lineTotal = p.price * item.qty;
        total += lineTotal;
        lines.push(`• ${p.nameEn} (Size ${item.size}) × ${item.qty} = ₹${lineTotal}`);
      });
      lines.push(`\nTotal: ₹${total}`);
      if (name) lines.push(`Name: ${name}`);
      if (phone) lines.push(`Phone: ${phone}`);
      if (address) lines.push(`Address: ${address}`);
      return lines.join("\n");
    }

    function renderOwnerPanel() {
      const body = $("ownerBody");
      if (!ownerUnlocked) {
        body.innerHTML = `
          <div class="pin-card">
            <p style="font-size:15px; font-weight:600;">${lang === "hi" ? "दुकानदार पिन दर्ज करें (डेमो PIN: 1234)" : "Enter Shopkeeper PIN (Demo PIN: 1234)"}</p>
            <input type="password" maxlength="4" class="pin-input" id="ownerPinInput" placeholder="••••" inputmode="numeric">
            <button type="button" class="btn-primary" id="unlockOwnerBtn">${lang === "hi" ? "पैनल खोलें" : "Unlock Panel"}</button>
          </div>
        `;
        return;
      }

      body.innerHTML = `
        <div class="note-box">
          ${lang === "hi"
            ? "यहाँ आप किसी भी चूड़ी का <strong>दाम बदल</strong> सकते हैं, <strong>स्टॉक खत्म / उपलब्ध</strong> कर सकते हैं, या <strong>नया प्रोडक्ट जोड़</strong> सकते हैं। (डेमो में बदलाव इसी फोन में सेव होंगे; असली दुकान के लिए Google Sheet से जुड़ता है।)"
            : "Edit any bangle's <strong>price</strong>, toggle <strong>In Stock / Out of Stock</strong>, or <strong>add a new product</strong> below. (Demo saves locally on this device; real client stores sync live via Google Sheets.)"}
        </div>

        <form class="owner-add-form" id="addProdForm">
          <div class="full" style="font-weight:800; color:var(--maroon); font-size:15px;">
            ${lang === "hi" ? "+ नया प्रोडक्ट जोड़ें" : "+ Add New Bangle"}
          </div>
          <div class="field">
            <label>Name (English)</label>
            <input type="text" id="newNameEn" placeholder="e.g. Maroon Kundan Set" required>
          </div>
          <div class="field">
            <label>नाम (हिंदी - optional)</label>
            <input type="text" id="newNameHi" placeholder="जैसे: मैरून कुंदन सेट">
          </div>
          <div class="field">
            <label>Category</label>
            <select id="newCat">
              ${CATEGORIES.filter((c) => c.id !== "all").map((c) => `<option value="${c.id}">${c.en}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>Price (₹)</label>
            <input type="number" id="newPrice" min="10" value="199" required>
          </div>
          <div class="field">
            <label>Pack / Unit</label>
            <input type="text" id="newUnit" placeholder="1 Dozen · 12 pcs" value="1 Dozen · 12 pcs">
          </div>
          <div class="field">
            <label>Upload Photo (optional)</label>
            <input type="file" id="newPhoto" accept="image/*">
          </div>
          <div class="full" style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="submit" class="btn-primary">${lang === "hi" ? "वेबसाइट पर जोड़ें" : "Add to Website"}</button>
            <button type="button" class="pill-btn" id="resetDemoBtn">${lang === "hi" ? "डेमो डेटा रीसेट" : "Reset Demo Data"}</button>
          </div>
        </form>

        <div class="owner-list">
          ${products.map((p) => `
            <div class="owner-row">
              <img src="${p.img}" alt="${p.nameEn}">
              <div>
                <div style="font-weight:700; font-size:13px;">${lang === "hi" ? (p.nameHi || p.nameEn) : p.nameEn}</div>
                <div style="font-size:11px; color:var(--muted);">${catLabel(p.cat)}</div>
              </div>
              <input type="number" class="owner-price-input" data-edit-price="${p.id}" value="${p.price}" min="10" aria-label="Price">
              <button type="button" class="stock-toggle ${p.inStock ? "in" : "out"}" data-toggle-stock="${p.id}">
                ${p.inStock ? t("inStock") : t("outOfStock")}
              </button>
            </div>
          `).join("")}
        </div>
      `;

      $("addProdForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameEn = $("newNameEn").value.trim();
        const nameHi = $("newNameHi").value.trim() || nameEn;
        const cat = $("newCat").value;
        const price = Math.max(10, Number($("newPrice").value) || 199);
        const unit = $("newUnit").value.trim() || "1 Dozen · 12 pcs";
        const file = $("newPhoto").files?.[0];

        const saveNew = (imgSrc) => {
          products.unshift({
            id: "custom-" + Date.now(),
            nameEn,
            nameHi,
            cat,
            unitEn: unit,
            unitHi: unit,
            price,
            colors: ["gold", "red"],
            img: imgSrc,
            inStock: true,
            premium: cat === "gold"
          });
          safeStorage.set("kangana_products_v7", products);
          renderProducts();
          renderMatches();
          renderOwnerPanel();
          showToast(lang === "hi" ? "नया प्रोडक्ट जुड़ गया!" : "New bangle added!");
        };

        if (file) {
          const reader = new FileReader();
          reader.onload = () => saveNew(reader.result);
          reader.readAsDataURL(file);
        } else {
          saveNew(IMG_MAP.goldPair);
        }
      });

      $("resetDemoBtn")?.addEventListener("click", () => {
        products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        safeStorage.set("kangana_products_v7", products);
        renderProducts();
        renderTrayBuilder();
        renderMatches();
        renderOwnerPanel();
        showToast("Demo data reset.");
      });
    }

    // Event delegation
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        activeCat = catBtn.dataset.cat;
        renderFilters();
        renderProducts();
        return;
      }

      const swBtn = e.target.closest("[data-swatch]");
      if (swBtn) {
        activeColor = swBtn.dataset.swatch;
        renderSwatches();
        renderMatches();
        return;
      }

      const sizeBtn = e.target.closest("[data-size-pid]");
      if (sizeBtn) {
        selectedSize[sizeBtn.dataset.sizePid] = sizeBtn.dataset.size;
        renderProducts();
        renderMatches();
        return;
      }

      
      const trayPick = e.target.closest("[data-tray-pick]");
      if (trayPick) {
        const p = products.find((x) => x.id === trayPick.dataset.trayPick);
        const emptyIdx = traySlots.findIndex((x) => x === null);
        if (!p) return;
        if (emptyIdx === -1) {
          showToast(lang === "hi" ? `आपका ${trayCapacity}-सेट बॉक्स पूरा भर चुका है!` : `Your ${trayCapacity}-set tray is already full!`);
          return;
        }
        traySlots[emptyIdx] = { id: p.id, nameEn: p.nameEn, nameHi: p.nameHi, price: p.price, img: p.img };
        renderTrayBuilder();
        return;
      }

      const trayRem = e.target.closest("[data-tray-remove]");
      if (trayRem) {
        traySlots[Number(trayRem.dataset.trayRemove)] = null;
        renderTrayBuilder();
        return;
      }

      const addBtn = e.target.closest("[data-add]");
      if (addBtn) {
        addToBag(addBtn.dataset.add);
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-idx]");
      if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.qtyIdx);
        const delta = Number(qtyBtn.dataset.delta);
        if (!bag[idx]) return;
        bag[idx].qty += delta;
        if (bag[idx].qty <= 0) bag.splice(idx, 1);
        safeStorage.set("kangana_bag_v1", bag);
        renderBag();
        return;
      }

      if (e.target.closest("#unlockOwnerBtn")) {
        const val = ($("ownerPinInput")?.value || "").trim();
        if (val === OWNER_PIN) {
          ownerUnlocked = true;
          renderOwnerPanel();
        } else {
          showToast("Wrong PIN — try 1234");
        }
        return;
      }

      const stockBtn = e.target.closest("[data-toggle-stock]");
      if (stockBtn) {
        const p = products.find((x) => x.id === stockBtn.dataset.toggleStock);
        if (!p) return;
        p.inStock = !p.inStock;
        safeStorage.set("kangana_products_v7", products);
        renderProducts();
        renderTrayBuilder();
        renderMatches();
        renderOwnerPanel();
        return;
      }
    });

    document.addEventListener("change", (e) => {
      const priceInput = e.target.closest("[data-edit-price]");
      if (priceInput) {
        const p = products.find((x) => x.id === priceInput.dataset.editPrice);
        if (!p) return;
        p.price = Math.max(10, Number(priceInput.value) || p.price);
        safeStorage.set("kangana_products_v7", products);
        renderProducts();
        renderTrayBuilder();
        renderMatches();
        renderBag();
        showToast(lang === "hi" ? "दाम अपडेट हो गया!" : "Price updated!");
      }
    });

    // Header & drawer controls
    $("langEn").addEventListener("click", () => { lang = "en"; safeStorage.set("kangana_lang", lang); applyLang(); });
    $("langHi").addEventListener("click", () => { lang = "hi"; safeStorage.set("kangana_lang", lang); applyLang(); });

    const openBag = () => { $("bagDrawer").classList.add("open"); $("bagOverlay").classList.add("open"); renderBag(); };
    const closeBag = () => { $("bagDrawer").classList.remove("open"); $("bagOverlay").classList.remove("open"); };
    $("openBagBtn").addEventListener("click", openBag);
    $("closeBagBtn").addEventListener("click", closeBag);
    $("bagOverlay").addEventListener("click", closeBag);

    $("addSignatureBtn").addEventListener("click", () => { addToBag("real-gold-pair"); openBag(); });

    const openOwner = () => { $("ownerModal").classList.add("open"); $("ownerModal").setAttribute("aria-hidden", "false"); renderOwnerPanel(); };
    const closeOwner = () => { $("ownerModal").classList.remove("open"); $("ownerModal").setAttribute("aria-hidden", "true"); };
    $("openOwnerBtn").addEventListener("click", openOwner);
    $("closeOwnerBtn").addEventListener("click", closeOwner);
    $("ownerModal").addEventListener("click", (e) => { if (e.target === $("ownerModal")) closeOwner(); });

    function openOrderSuccess(details, orderId, totalText, waUrl) {
      $("orderSuccessTitle").textContent = lang === "hi" ? "ऑर्डर तैयार है! ✓" : "Order Placed!";
      $("orderSuccessMsg").textContent = lang === "hi"
        ? `धन्यवाद ${details.name}! आपका ऑर्डर #${orderId} तैयार है। नीचे दिए बटन से WhatsApp पर Send दबाएँ।`
        : `Thank you, ${details.name}! Your order #${orderId} is ready. Tap Send on WhatsApp to confirm with the shopkeeper.`;
      $("orderSuccessSummary").innerHTML = `
        <div><strong>Order ID:</strong> #${orderId}</div>
        <div><strong>Name:</strong> ${details.name}</div>
        <div><strong>Phone:</strong> ${details.phone}</div>
        <div><strong>Address:</strong> ${details.address}</div>
        <div><strong>Total:</strong> ${totalText}</div>
      `;
      $("orderWaLink").href = waUrl;
      $("orderSuccessModal").classList.add("open");
      $("orderSuccessModal").setAttribute("aria-hidden", "false");
    }

    const closeOrderSuccess = () => {
      $("orderSuccessModal").classList.remove("open");
      $("orderSuccessModal").setAttribute("aria-hidden", "true");
    };
    $("closeOrderSuccessBtn")?.addEventListener("click", closeOrderSuccess);
    $("orderSuccessModal")?.addEventListener("click", (e) => { if (e.target === $("orderSuccessModal")) closeOrderSuccess(); });

    $("whatsappBtn").addEventListener("click", () => {
      if (!bag.length) { showToast(t("emptyBag")); return; }
      const details = validateCustomerDetails();
      if (!details) return;
      const orderId = "KG" + String(Date.now()).slice(-5);
      const totalText = $("bagTotal").textContent;
      const SHOP_WHATSAPP = "918755713954"; // Yahan shopkeeper ka asli WhatsApp number daalna (91 + 10 digits)
const url = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(buildOrderText(details, orderId))}`;
      closeBag();
      openOrderSuccess(details, orderId, totalText, url);
      bag = [];
      safeStorage.set("kangana_bag_v1", bag);
      renderBag();
      window.open(url, "_blank", "noopener");
    });

    $("copyOrderBtn").addEventListener("click", () => {
      if (!bag.length) { showToast(t("emptyBag")); return; }
      const details = validateCustomerDetails();
      if (!details) return;
      const orderId = "KG" + String(Date.now()).slice(-5);
      const txt = buildOrderText(details, orderId);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast(lang === "hi" ? "ऑर्डर मैसेज कॉपी हो गया!" : "Order message copied!")).catch(() => fallbackCopy(txt));
      } else fallbackCopy(txt);
    });

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast("Order message copied!"); } catch {}
      ta.remove();
    }


    $("traySize6").addEventListener("click", () => {
      if (trayCapacity === 6) return;
      trayCapacity = 6;
      const kept = traySlots.filter(Boolean).slice(0, 6);
      traySlots = kept.concat(Array(6 - kept.length).fill(null));
      renderTrayBuilder();
    });
    $("traySize12").addEventListener("click", () => {
      if (trayCapacity === 12) return;
      trayCapacity = 12;
      const kept = traySlots.filter(Boolean);
      traySlots = kept.concat(Array(12 - kept.length).fill(null));
      renderTrayBuilder();
    });
    $("clearTrayBtn").addEventListener("click", () => {
      traySlots = Array(trayCapacity).fill(null);
      renderTrayBuilder();
      showToast(lang === "hi" ? "ट्रे खाली कर दी गई।" : "Bridal tray cleared.");
    });
    $("addTrayComboBtn").addEventListener("click", () => {
      const filled = traySlots.filter(Boolean);
      if (filled.length < trayCapacity) {
        showToast(lang === "hi"
          ? `कृपया सभी ${trayCapacity} सेट चुनें (${filled.length}/${trayCapacity} भरे हैं)`
          : `Please fill all ${trayCapacity} slots first (${filled.length}/${trayCapacity} filled).`);
        return;
      }
      const subtotal = filled.reduce((sum, x) => sum + x.price, 0);
      const discPct = getTrayDiscountPct();
      const finalPrice = Math.max(0, subtotal - Math.round(subtotal * discPct));
      const size = $("trayBangleSize").value || "2.4";
      const summaryNames = filled.map((x) => x.nameEn).slice(0, 4).join(", ") + (filled.length > 4 ? ` +${filled.length - 4} more` : "");
      bag.push({
        id: "combo-" + Date.now(),
        isCombo: true,
        titleEn: `Complete Bridal Tray Combo (${trayCapacity}-Set)`,
        titleHi: `कम्प्लीट ब्राइडल ट्रे कॉम्बो (${trayCapacity}-सेट)`,
        price: finalPrice,
        size,
        qty: 1,
        img: IMG_MAP.heroFlatlay,
        meta: `${summaryNames} (${trayCapacity === 12 ? "15%" : "10%"} OFF applied)`
      });
      safeStorage.set("kangana_bag_v1", bag);
      traySlots = Array(trayCapacity).fill(null);
      renderTrayBuilder();
      renderBag();
      openBag();
      showToast(lang === "hi" ? "ब्राइडल ट्रे कॉम्बो बैग में जुड़ गया ♡" : "Bridal Tray Combo added to bag ♡");
    });

    applyLang();

    // Click-only Luxury Intro Opener
    (function initIntroOpener() {
      const opener = $("introOpener");
      const enterBtn = $("enterBoutiqueBtn");
      const sparks = $("openerSparks");
      if (!opener || !enterBtn) return;

      let alreadySeen = false;
      try { alreadySeen = sessionStorage.getItem("kangana_opener_v1") === "1"; } catch {}
      if (alreadySeen) {
        opener.classList.add("is-hidden");
        return;
      }

      document.body.classList.add("opener-locked");
      for (let i = 0; i < 24; i++) {
        const sp = document.createElement("span");
        sp.className = "opener-spark";
        const sz = 4 + Math.random() * 8;
        sp.style.width = `${sz}px`;
        sp.style.height = `${sz}px`;
        sp.style.left = `${Math.random() * 100}%`;
        sp.style.top = `${Math.random() * 100}%`;
        sp.style.setProperty("--dur", `${4 + Math.random() * 4}s`);
        sp.style.setProperty("--delay", `${Math.random() * 2.5}s`);
        sparks?.appendChild(sp);
      }

      enterBtn.addEventListener("click", () => {
        try { sessionStorage.setItem("kangana_opener_v1", "1"); } catch {}
        opener.classList.add("is-leaving");
        document.body.classList.remove("opener-locked");
        window.scrollTo({ top: 0, behavior: "instant" });
        setTimeout(() => opener.classList.add("is-hidden"), 1350);
      });
    })();
   // Level-Up 1: Smooth Scroll-Reveal Observer
    (function initScrollReveal() {
      const targets = document.querySelectorAll("main section .gold-banner, main section .sec-head, main section .tray-box, main section .matcher-box, main section .size-guide-box");
      if (!("IntersectionObserver" in window)) return;
      targets.forEach((el) => el.classList.add("reveal-up"));
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
      targets.forEach((el) => observer.observe(el));
    })();
// Level-Up 3: Light / Night Maroon Theme Toggle
    (function initThemeToggle() {
      const btn = $("themeToggleBtn");
      if (!btn) return;
      const saved = safeStorage.get("kangana_theme_v1", "light");
      const apply = (mode) => {
        document.body.classList.toggle("dark-theme", mode === "dark");
        btn.textContent = mode === "dark" ? "☀️" : "🌙";
      };
      apply(saved);
      btn.addEventListener("click", () => {
        const next = document.body.classList.contains("dark-theme") ? "light" : "dark";
        safeStorage.set("kangana_theme_v1", next);
        apply(next);
      });
    })();

    // Level-Up 4: Full-Screen Numbered Mobile Menu
    (function initMobileMenu() {
      const menu = $("mobileMenu");
      const openBtn = $("openMobileMenuBtn");
      const closeBtn = $("closeMobileMenuBtn");
      const bagBtn = $("mobileMenuBagBtn");
      if (!menu || !openBtn) return;

      const close = () => {
        menu.classList.remove("open");
        menu.setAttribute("aria-hidden", "true");
        document.body.classList.remove("opener-locked");
      };
      openBtn.addEventListener("click", () => {
        menu.classList.add("open");
        menu.setAttribute("aria-hidden", "false");
        document.body.classList.add("opener-locked");
      });
      closeBtn?.addEventListener("click", close);
      menu.querySelectorAll("[data-mm-close]").forEach((a) => a.addEventListener("click", close));
      bagBtn?.addEventListener("click", () => { close(); openBag(); });
    })();

    // Level-Up 5: Product Quick-View Modal & Footer Category Jump
    function openQuickView(pid) {
      const p = products.find((x) => x.id === pid);
      const modal = $("quickViewModal");
      const body = $("quickViewBody");
      if (!p || !modal || !body) return;
      const title = lang === "hi" ? (p.nameHi || p.nameEn) : p.nameEn;
      const unit = lang === "hi" ? (p.unitHi || p.unitEn) : p.unitEn;
      const curSize = selectedSize[p.id] || "2.4";
      body.innerHTML = `
        <img src="${p.img}" alt="${title}" class="qv-img">
        <div class="qv-info">
          <span class="sec-kicker" style="margin-bottom:0;"><span class="kicker-dot"></span>${p.premium ? t("premiumTag") : catLabel(p.cat)}</span>
          <h3 class="qv-title serif">${title}</h3>
          <div style="font-size:13.5px; color:var(--muted);">${unit}</div>
          <div class="qv-price">₹${p.price}</div>
          <div class="size-row">
            <span class="size-label">${t("sizeWord")}:</span>
            ${SIZES.map((s) => `<button type="button" class="size-chip ${curSize === s ? "active" : ""}" data-qv-size="${s}" data-qv-pid="${p.id}">${s}</button>`).join("")}
          </div>
          <button type="button" class="btn-primary" id="qvAddBtn" data-qv-add="${p.id}" ${p.inStock ? "" : "disabled"} style="width:100%; justify-content:center; margin-top:6px;">
            ${p.inStock ? (lang === "hi" ? "+ बैग में जोड़ें" : "+ Add to Bangle Bag") : t("outOfStock")}
          </button>
          <div style="font-size:12px; color:var(--muted); opacity:.85;">✓ Safe bubble-wrap packing · Direct WhatsApp checkout</div>
        </div>
      `;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    const closeQuickView = () => {
      const modal = $("quickViewModal");
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };
    $("closeQuickViewBtn")?.addEventListener("click", closeQuickView);
    $("quickViewModal")?.addEventListener("click", (e) => { if (e.target === $("quickViewModal")) closeQuickView(); });

    document.addEventListener("click", (e) => {
      const imgWrap = e.target.closest(".product-card .card-img-wrap");
      if (imgWrap) {
        const card = imgWrap.closest("[data-pid]");
        if (card) openQuickView(card.dataset.pid);
        return;
      }
      const qvSize = e.target.closest("[data-qv-size]");
      if (qvSize) {
        selectedSize[qvSize.dataset.qvPid] = qvSize.dataset.qvSize;
        renderProducts();
        renderMatches();
        openQuickView(qvSize.dataset.qvPid);
        return;
      }
      const qvAdd = e.target.closest("[data-qv-add]");
      if (qvAdd) {
        addToBag(qvAdd.dataset.qvAdd);
        closeQuickView();
        openBag();
        return;
      }
      const footCat = e.target.closest("[data-footer-cat]");
      if (footCat) {
        activeCat = footCat.dataset.footerCat;
        renderFilters();
        renderProducts();
      }
    });
