/**
 * CALLÉNE — Contemporary Womenswear
 * Central Product Data Repository (16 Rich Editorial Products)
 * Categories: Tops, Bottoms, Dresses, Knitwear
 */

const CALLENE_PRODUCTS = [
  // ==========================================
  // TOPS (4 Products)
  // ==========================================
  {
    id: "top-01",
    name: "Élise Oversized Shirt",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 349000,
    originalPrice: 419000,
    colors: [
      { name: "Crisp Pure White", hex: "#FFFFFF" },
      { name: "Chambray Beige", hex: "#DED0BD" },
      { name: "Muted Brick Red", hex: "#873F42" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Essential",
    badgeType: "bestseller",
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 67,
    image: "images/Elise-Oversized-shirt.jpg",
    hoverImage: "",
    description: "Kemeja katun poplin berpotongan oversized dengan dropped shoulder dan kerah runcing klasik. Memberikan siluet boyish yang dipadukan dengan aksen feminin tak lekang waktu.",
    details: [
      "Material: 100% Long-Staple Cotton Poplin bernapas tinggi",
      "Kerah kokoh berlapis interlining premium anti-melengkung",
      "Manset pergelangan tangan berdobel kancing tanduk alami",
      "Potongan belakang berlipit tengah (box pleat) untuk kelonggaran gerak",
      "Cocok sebagai kemeja resmi maupun outer santai"
    ]
  },
  {
    id: "top-02",
    name: "Céleste Cowl Neck Top",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 289000,
    originalPrice: 349000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 22,
    image: "images/Celeste-Cowl-Neck-Top.jpg",
    hoverImage: "",
    description: "Atasan camisole satin sutra matte dengan draping cowl neck yang jatuh memikat di dada. Tali spageti halus yang dapat disesuaikan untuk kenyamanan personal.",
    details: [
      "Material: Matte Silk Satin Blend sejuk dan anti-statis",
      "Garis leher cowl lembut yang mempertegas tulang selangka",
      "Tali bahu adjustable dengan ring logam berlapis emas doff",
      "Furing ganda di area dada (tidak menerawang)",
      "Perawatan: Cuci lembut dengan deterjen khusus"
    ]
  },
  {
    id: "top-03",
    name: "Aveline Classic Vest",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 389000,
    originalPrice: null,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Mocha", hex: "#765C49" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Trending",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 31,
    image: "images/Aveline-Classic-Vest.jpg",
    hoverImage: "",
    description: "Vest tailoring modern berpotongan ramping dengan garis leher V dalam dan deretan kancing tanduk. Sempurna dikenakan solo sebagai atasan chic atau dilapis di atas kemeja.",
    details: [
      "Material: Poly-Rayon Tailoring Twill bertekstur tegas",
      "Kancing depan warna tanduk alami premium",
      "Tali gesper pengatur di bagian belakang pinggang",
      "Full furing satin bernapas",
      "Memberikan proporsi pinggang ramping proporsional"
    ]
  },
  {
    id: "top-04",
    name: "Léonie Linen Blouse",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 379000,
    originalPrice: 439000,
    colors: [
      { name: "Ivory White", hex: "#F5F0E8" },
      { name: "Warm Taupe", hex: "#B49A7C" },
      { name: "Olive Moss", hex: "#53634E" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Eco Blend",
    badgeType: "sustainable",
    isNew: false,
    isBestseller: true,
    rating: 4.7,
    reviewsCount: 45,
    image: "images/Leonie-Linen-Blouse.jpg",
    hoverImage: "",
    description: "Blus linen asimetris dengan model lilit samping (wrap) yang fleksibel mengikuti kontur tubuh. Kerah kimono kontemporer memberikan nuansa elegan effortless.",
    details: [
      "Material: 100% French Flax Linen pra-dicuci (extra lembut)",
      "Tali pengikat samping dapat diikat pita maupun simpul minimalis",
      "Lengan tiga perempat dengan keliman lebar",
      "Kain berpori sejuk ideal untuk iklim tropis",
      "Perawatan: Setrika uap hangat"
    ]
  },

  // ==========================================
  // BOTTOMS (4 Products)
  // ==========================================
  {
    id: "bot-01",
    name: "Palais Pleated Pants",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 429000,
    originalPrice: 499000,
    colors: [
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Mocha", hex: "#765C49" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: false,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 52,
    image: "images/Palais-Pleated-Pants.jpg",
    hoverImage: "",
    description: "Celana panjang high-waist dengan lipit ganda (double pleat) yang menyulap proporsi kaki terlihat lebih jenjang. Bahan drape premium yang tahan kusut sepanjang hari.",
    details: [
      "Material: Cotton Twill Draped Blend anti-lecek",
      "Pinggang belakang elastis tersembunyi untuk kenyamanan maksimal",
      "Resleting YKK berkualitas tinggi dan gesper kancing tersembunyi",
      "Dua kantong samping fungsional berkedalaman aman untuk smartphone",
      "Potongan wide-leg jatuh sempurna di atas sepatu"
    ]
  },
  {
    id: "bot-02",
    name: "Nocturne Linen Midi Skirt",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 389000,
    originalPrice: null,
    colors: [
      { name: "Earthy Taupe", hex: "#B49A7C" },
      { name: "Espresso", hex: "#302820" },
      { name: "Olive Forest", hex: "#53634E" }
    ],
    sizes: ["S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 16,
    image: "images/Nocturne-Linen-Midi-Skirt.jpg",
    hoverImage: "images/Nocturne-Linen-Midi-Skirt-2.jpg",
    description: "Rok midi beraksen wrap dengan ikatan samping yang dapat disesuaikan. Memiliki draping lembut yang melambai cantik ketika melangkah di lorong kampus maupun kafe.",
    details: [
      "Material: Linen Blend Bertekstur Organik",
      "Tali simpul samping berdesain minimalis tanpa logam",
      "Aksen asimetris anggun pada hem bagian bawah",
      "Dilengkapi furing sejuk anti-tembus pandang",
      "Panjang midi di bawah lutut yang sopan dan santai"
    ]
  },
  {
    id: "bot-03",
    name: "Rivoli Palazzo Pants",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 449000,
    originalPrice: 519000,
    colors: [
      { name: "Ivory Cream", hex: "#F5F0E8" },
      { name: "Deep Burgundy", hex: "#642D32" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Must-Have",
    badgeType: "featured",
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 38,
    image: "images/Rivoli-Palazzo-Pants.jpg",
    hoverImage: "images/Rivoli-Palazzo-Pants-2.jpg",
    description: "Celana palazzo bersiluet ekstra lebar yang menjamin keleluasaan bergerak. Jatuh anggun menyerupai rok panjang saat berdiri tenang, namun fungsional seperti celana aktif.",
    details: [
      "Material: Silky Crepe Poly-Blend lembut bertekstur",
      "Ban pinggang depan mulus dengan karet tersembunyi di belakang",
      "Kelim bawah dobel lapis untuk berat drape yang proporsional",
      "Dua kantong miring samping",
      "Warna tahan cuci berulang kali"
    ]
  },
  {
    id: "bot-04",
    name: "Vendôme Straight Pants",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 419000,
    originalPrice: null,
    colors: [
      { name: "Classic Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Forest Green", hex: "#344638" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Signature",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 29,
    image: "images/Vendome-Straight-Pants.jpg",
    hoverImage: "",
    description: "Celana pipa lurus klasik dengan garis lipatan setrika tengah permanen (pressed crease). Potongan yang memberikan ilusi siluet tubuh lebih jenjang dan rapi profesional.",
    details: [
      "Material: Cotton Stretch Draped Weave (2% Elastane)",
      "Jahitan dalam berkunci obras halus semi-butik",
      "Garis setrika tengah yang memudahkan perawatan",
      "Kantong paspol di bagian belakang kanan",
      "Mudah dipadukan dengan sneakers, loafers, maupun kitten heels"
    ]
  },

  // ==========================================
  // DRESSES (4 Products)
  // ==========================================
  {
    id: "dre-01",
    name: "Sélène Silk Slip Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 489000,
    originalPrice: 579000,
    colors: [
      { name: "Ivory Cream", hex: "#F5F0E8" },
      { name: "Deep Burgundy", hex: "#642D32" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 73,
    image: "images/Selene-Silk-Slip-Dress.jpg",
    hoverImage: "",
    description: "Gaun midi dengan potongan bias-cut yang jatuh anggun mengikuti kontur tubuh. Memberikan siluet feminin effortlessly elegant baik dikenakan tunggal untuk evening dinner maupun dilapis outer rajut.",
    details: [
      "Material: Silky Satin Poly-Blend dengan kilau matte mewah",
      "Tali spageti yang dapat diatur panjang-pendeknya",
      "Belahan samping halus untuk kemudahan melangkah",
      "Tidak menerawang dengan furing lembut ganda di bagian dada",
      "Perawatan: Cuci lembut dengan deterjen khusus sutra"
    ]
  },
  {
    id: "dre-02",
    name: "Margaux Linen Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 529000,
    originalPrice: null,
    colors: [
      { name: "Natural Flax", hex: "#DED0BD" },
      { name: "Muted Brick", hex: "#873F42" },
      { name: "Olive Forest", hex: "#53634E" }
    ],
    sizes: ["S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 18,
    image: "images/Margaux-Linen-Dress.jpg",
    hoverImage: "",
    description: "Gaun midi berstruktur tiering bertingkat dengan kerah square neck bernuansa romantis. Terbuat dari linen alami murni yang ringan berayun lembut saat ditiup angin sore.",
    details: [
      "Material: 100% Linen Murni Grade A",
      "Garis leher kotak (square neck) yang feminin dan modis",
      "Kantong tersembunyi di keliman kedua sisi",
      "Resleting tersembunyi di bagian punggung",
      "Potongan rileks yang nyaman untuk seharian berlibur"
    ]
  },
  {
    id: "dre-03",
    name: "Delphine Shirt Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 499000,
    originalPrice: 589000,
    colors: [
      { name: "Crisp White", hex: "#FFFFFF" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Editor's Pick",
    badgeType: "featured",
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 42,
    image: "images/Delphine-Shirt-Dress.jpg",
    hoverImage: "images/Delphine-Shirt-Dress-2.jpg",
    description: "Gaun kemeja berkancing penuh dengan aksen lipit tuck di bagian pinggang yang membentuk siluet jam pasir secara natural tanpa terasa sesak.",
    details: [
      "Material: Cotton Twill Draped Blend",
      "Kancing tersembunyi di balik plaket depan",
      "Kerah kemeja formal kontemporer",
      "Dilengkapi sabuk kain lepas-pasang senada",
      "Panjang midi proporsional untuk kuliah maupun magang"
    ]
  },
  {
    id: "dre-04",
    name: "Amélie Maxi Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 569000,
    originalPrice: 659000,
    colors: [
      { name: "Deep Burgundy", hex: "#642D32" },
      { name: "Espresso Noir", hex: "#302820" },
      { name: "Olive Moss", hex: "#53634E" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Limited Edition",
    badgeType: "limited",
    isNew: true,
    isBestseller: false,
    rating: 5.0,
    reviewsCount: 15,
    image: "images/Amelie-Maxi-Dress.jpg",
    hoverImage: "",
    description: "Gaun maxi berpotongan kolom arsitektural minimalis dengan garis leher perahu (boat neck). Desain tanpa detail berlebih yang menonjolkan keanggunan alami pemakainya.",
    details: [
      "Material: Heavy Drape Modal-Crepe berkualitas butik",
      "Belahan slit belakang halus untuk kenyamanan melangkah cepat",
      "Jahitan keliman butik (blind hem) tidak terlihat dari luar",
      "Furing jersey sejuk di seluruh bagian dalam gaun",
      "Perawatan: Dry clean atau cuci tangan suhu dingin"
    ]
  },

  // ==========================================
  // KNITWEAR / LAYERING EDIT (4 Products)
  // ==========================================
  {
    id: "knt-01",
    name: "Clémentine Knit Cardigan",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 369000,
    originalPrice: 429000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Warm Taupe", hex: "#B49A7C" },
      { name: "Forest Green", hex: "#344638" }
    ],
    sizes: ["S-M", "M-L"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 61,
    image: "images/Clementine-Knit-Cardigan.jpg",
    hoverImage: "",
    description: "Kardigan rajut halus bertekstur rusuk mikro yang lembut di kulit tanpa rasa gatal. Menawarkan potongan pas badan yang santai dengan garis leher V-neck yang memikat.",
    details: [
      "Material: 60% Viscose Berkelanjutan, 40% Katun Sisir",
      "Kancing mutiara imitasi matte bernuansa vintage",
      "Serat breathable yang nyaman untuk iklim tropis ber-AC",
      "Ujung lengan dan keliman bergelombang halus",
      "Perawatan: Jemur mendatar, hindari digantung saat basah"
    ]
  },
  {
    id: "knt-02",
    name: "Camille Turtleneck Top",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 459000,
    originalPrice: null,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Mocha", hex: "#765C49" },
      { name: "Deep Burgundy", hex: "#642D32" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 27,
    image: "images/Camille-Turtleneck-Top.jpg",
    hoverImage: "",
    description: "Rajutan leher tinggi ringan (lightweight turtleneck) yang pas badan namun tidak mencekik. Bahan campuran katun dan serat kasmir sintetis lembut yang sejuk dan tidak berat.",
    details: [
      "Material: Cotton-Cashmere Touch Ultra Soft",
      "Kerah lipat elastis yang mempertahankan bentuk aslinya",
      "Ditenun rapat tanpa risiko serat terburai",
      "Cocok sebagai inner layer di balik blazer maupun mantel",
      "Tahan cuci dan tidak mudah berbulu (anti-pilling)"
    ]
  },
  {
    id: "knt-03",
    name: "Solène Knit Sweater",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 399000,
    originalPrice: 479000,
    colors: [
      { name: "Bone Ivory", hex: "#F5F0E8" },
      { name: "Earthy Taupe", hex: "#B49A7C" },
      { name: "Olive Forest", hex: "#53634E" }
    ],
    sizes: ["S-M", "M-L"],
    badge: "Eco Blend",
    badgeType: "sustainable",
    isNew: false,
    isBestseller: true,
    rating: 4.7,
    reviewsCount: 35,
    image: "images/Solene-Knit-Sweater.jpg",
    hoverImage: "",
    description: "Sweater rajut longgar dengan teknik tenun berpori terbuka (open-stitch). Dirancang khusus agar udara dapat mengalir bebas, menciptakan gaya santai yang berkarakter.",
    details: [
      "Material: 100% Benang Katun Daur Ulang Bernapas",
      "Pundak jatuh (dropped shoulder) bernuansa relaks",
      "Leher bulat lebar yang dapat digeser ke salah satu bahu",
      "Dapat dipadukan dengan camisole atau bralette sutra",
      "Perawatan: Cuci dengan laundry net"
    ]
  },
  {
    id: "knt-04",
    name: "Inès Knit Polo Top",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 329000,
    originalPrice: null,
    colors: [
      { name: "Espresso", hex: "#302820" },
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Muted Brick", hex: "#873F42" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 19,
    image: "images/Ines-Knit-Polo.jpg",
    hoverImage: "",
    description: "Atasan rajut tanpa lengan dengan kerah polo beraksen retro kontemporer. Membawa sentuhan preppy modern yang rapi untuk dipadukan dengan celana pleat maupun rok wrap.",
    details: [
      "Material: Viscose-Stretch Knit halus dan sejuk",
      "Kerah polo bergaris tegas tanpa kancing (open placket)",
      "Potongan panjang pas di atas garis pinggul celana",
      "Serat rajut padat yang tidak menerawang",
      "Warna tidak pudar setelah dicuci"
    ]
  },

  // ==========================================
  // NEW ADDITIONS — TOPS (4 Products)
  // ==========================================
  {
    id: "top-05",
    name: "Elara Square Neck Top",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 319000,
    originalPrice: 379000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 18,
    image: "images/Elara-Square-Neck-Top.jpg",
    hoverImage: "",
    description: "A refined square-neck top with clean structured seams and a gently fitted silhouette. Designed for effortless everyday layering or wearing solo from morning meetings to dinner.",
    details: [
      "Material: Breathable Cotton-Modal Knit Blend",
      "Clean square neckline that frames the collarbone",
      "Double-lined front bodice for opaque comfort",
      "Smooth stretch fit that moves naturally with you",
      "Care: Gentle machine wash cold, lay flat to dry"
    ]
  },
  {
    id: "top-06",
    name: "Clara Sleeveless Top",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 289000,
    originalPrice: null,
    colors: [
      { name: "Crisp White", hex: "#FFFFFF" },
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Essential",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 24,
    image: "images/Clara-Sleeveless-Top.jpg",
    hoverImage: "",
    description: "A minimalist sleeveless top cut from breathable woven cotton-blend fabric. Its clean neckline and relaxed drape pair easily with tailored trousers, skirts, or denim.",
    details: [
      "Material: Lightweight Woven Cotton-Linen Blend",
      "Clean crew neckline with subtle shoulder coverage",
      "Keyhole button closure at the back neck",
      "Soft curved hem ideal for tucking in or wearing loose",
      "Care: Hand wash or gentle cold cycle"
    ]
  },
  {
    id: "top-07",
    name: "Audrey Striped Shirt",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 359000,
    originalPrice: 429000,
    colors: [
      { name: "Ivory Stripe", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso Stripe", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 33,
    image: "images/Audrey-Striped-Shirt.jpg",
    hoverImage: "",
    description: "A timeless striped button-down shirt featuring a crisp collar and slightly relaxed fit. Crafted from lightweight poplin for breathable all-day comfort and polished styling.",
    details: [
      "Material: 100% Yarn-Dyed Cotton Poplin",
      "Classic pointed collar with neat concealed placket",
      "Relaxed dropped-shoulder silhouette",
      "Adjustable buttoned cuffs for rolled-sleeve styling",
      "Care: Machine wash cold, warm steam iron"
    ]
  },
  {
    id: "top-08",
    name: "Bianca Wrap Blouse",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 369000,
    originalPrice: null,
    colors: [
      { name: "Warm Ivory", hex: "#F5F0E8" },
      { name: "Muted Brick", hex: "#873F42" },
      { name: "Olive Forest", hex: "#53634E" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Editor's Pick",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 21,
    image: "images/Bianca-Wrap-Blouse.jpg",
    hoverImage: "",
    description: "An elegant wrap blouse with a flattering V-neckline and adjustable waist tie. Soft flowing sleeves create a feminine silhouette suited for workdays and weekend brunches.",
    details: [
      "Material: Soft Textured Viscose Crepe",
      "True wrap closure with internal anchor button",
      "Long slender waist ties for custom fit",
      "Fluid drape that stays comfortable in warm weather",
      "Care: Gentle wash cold, hang to dry"
    ]
  },

  // ==========================================
  // NEW ADDITIONS — BOTTOMS (4 Products)
  // ==========================================
  {
    id: "bot-05",
    name: "Louise Tailored Shorts",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 329000,
    originalPrice: 389000,
    colors: [
      { name: "Classic Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 17,
    image: "images/Louise-Tailored-Shorts.jpg",
    hoverImage: "",
    description: "High-waisted tailored shorts with subtle front pleats and a clean A-line leg opening. Thoughtfully proportioned for warm weather while keeping a sharp, refined look.",
    details: [
      "Material: Structured Cotton-Twill Blend",
      "High-rise waistband with discreet side pockets",
      "Double front pleats for relaxed thigh comfort",
      "Concealed zip and hook-and-bar closure",
      "Care: Machine wash cold, iron on medium heat"
    ]
  },
  {
    id: "bot-06",
    name: "Stella Wide-Leg Jeans",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 459000,
    originalPrice: 529000,
    colors: [
      { name: "Ecru Denim", hex: "#F5F0E8" },
      { name: "Classic Indigo", hex: "#3B4D63" },
      { name: "Charcoal Wash", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 44,
    image: "images/Stella-Wide-Leg-Jeans.jpg",
    hoverImage: "",
    description: "Relaxed wide-leg denim jeans with a flattering high rise and clean five-pocket construction. Made from soft yet structured cotton denim for effortless everyday wear.",
    details: [
      "Material: 100% Cotton Non-Stretch Softened Denim",
      "Flattering high waist with classic belt loops",
      "Full-length wide leg silhouette",
      "Minimalist tonal stitching with antique brass button",
      "Care: Wash inside out in cold water"
    ]
  },
  {
    id: "bot-07",
    name: "Florence Tailored Pants",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 439000,
    originalPrice: null,
    colors: [
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso", hex: "#302820" },
      { name: "Forest Green", hex: "#344638" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Signature",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 28,
    image: "images/Florence-Tailored-Pants.jpg",
    hoverImage: "",
    description: "Full-length tailored trousers featuring a smooth high waistband and crisp front creases. Designed to elongate your silhouette with comfortable movement from desk to evening.",
    details: [
      "Material: Breathable Poly-Rayon Suiting Twill",
      "Smooth flat front with hidden elasticated back waist",
      "Pressed center creases for a sharp tailored finish",
      "Deep functional side slant pockets",
      "Care: Cold gentle wash, steam press"
    ]
  },
  {
    id: "bot-08",
    name: "Estelle A-Line Skirt",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 349000,
    originalPrice: null,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Espresso Noir", hex: "#302820" },
      { name: "Deep Burgundy", hex: "#642D32" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 19,
    image: "images/Estelle-Mini-Skirt.jpg",
    hoverImage: "",
    description: "A classic high-waisted A-line skirt with a clean silhouette and subtle flared hem. Structured cotton twill keeps its shape neatly while remaining light and easy to style.",
    details: [
      "Material: Structured Cotton-Twill with soft lining",
      "High-waisted A-line cut for balanced proportions",
      "Concealed back zipper for a seamless front finish",
      "Comfortable built-in inner shorts lining",
      "Care: Gentle machine wash cold"
    ]
  },

  // ==========================================
  // NEW ADDITIONS — DRESSES (2 Products)
  // ==========================================
  {
    id: "dre-05",
    name: "Juliette Midi Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 479000,
    originalPrice: 549000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Muted Brick", hex: "#873F42" },
      { name: "Olive Forest", hex: "#53634E" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 37,
    image: "images/Juliette-Midi-Dress.jpg",
    hoverImage: "",
    description: "A graceful midi dress with a softly defined waist and fluid skirt movement. Crafted from lightweight breathable fabric for effortless daytime elegance and casual gatherings.",
    details: [
      "Material: Soft Cotton-Viscose Draped Blend",
      "Feminine contoured bodice with subtle waist shaping",
      "Flared midi skirt with concealed side-seam pockets",
      "Breathable half-lining for all-day comfort",
      "Care: Cold hand wash or delicate cycle"
    ]
  },
  {
    id: "dre-06",
    name: "Rosalie Maxi Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 549000,
    originalPrice: 599000,
    colors: [
      { name: "Champagne Ivory", hex: "#F5F0E8" },
      { name: "Deep Burgundy", hex: "#642D32" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Limited Edition",
    badgeType: "limited",
    isNew: true,
    isBestseller: false,
    rating: 5.0,
    reviewsCount: 23,
    image: "images/Rosalie-Maxi-Dress.jpg",
    hoverImage: "",
    description: "An ankle-grazing maxi dress with delicate draping and an understated minimalist cut. Designed to feel airy and comfortable while offering timeless poise for special occasions.",
    details: [
      "Material: Fluid Satin-Crepe Matte Blend",
      "Clean neckline with graceful full-length drape",
      "Concealed side zipper for smooth silhouette",
      "Fully lined bodice (non-sheer finish)",
      "Care: Gentle hand wash cold or dry clean"
    ]
  },

  // ==========================================
  // NEW ADDITIONS — KNITWEAR (2 Products)
  // ==========================================
  {
    id: "knt-05",
    name: "Louise Knit Top",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 339000,
    originalPrice: null,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 20,
    image: "images/Louise-Knit-Top.jpg",
    hoverImage: "",
    description: "A fine-gauge knit top with a soft touch and flattering neat fit. Breathable yarn makes it ideal for wearing on its own or layering smoothly under blazers and jackets.",
    details: [
      "Material: Soft Combed Cotton-Viscose Fine Knit",
      "Fine-ribbed neckline and hem for lasting shape",
      "Lightweight breathable knit suited for tropical weather",
      "Smooth non-bulky fit for easy layering",
      "Care: Hand wash cold and dry flat"
    ]
  },
  {
    id: "knt-06",
    name: "Madeleine Knit Cardigan",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 389000,
    originalPrice: 449000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Forest Green", hex: "#344638" }
    ],
    sizes: ["S-M", "M-L"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 39,
    image: "images/Madeleine-Knit-Cardigan.jpg",
    hoverImage: "",
    description: "A timeless button-front knit cardigan crafted from soft cotton-viscose yarn. Finished with subtle ribbed trims and a relaxed fit for effortless daily layering.",
    details: [
      "Material: 65% Combed Cotton, 35% Viscose Knit",
      "Tortoiseshell-tone front buttons",
      "Ribbed cuffs and relaxed cropped-to-hip length",
      "Soft itch-free texture against bare skin",
      "Care: Wash in laundry bag, dry flat"
    ]
  },

  // ==========================================
  // NEW ADDITIONS — OUTERWEAR (2 Products)
  // ==========================================
  {
    id: "out-01",
    name: "Josephine Classic Blazer",
    category: "outerwear",
    categoryLabel: "Outerwear",
    collectionKey: "layering",
    price: 579000,
    originalPrice: 649000,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Signature",
    badgeType: "featured",
    isNew: true,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 41,
    image: "images/Josephine-Classic-Blazer.jpg",
    hoverImage: "",
    description: "A single-breasted classic blazer tailored with clean notched lapels and lightly structured shoulders. Effortlessly elevates jeans, dresses, or matching trousers with quiet sophistication.",
    details: [
      "Material: Premium Poly-Rayon Tailoring Twill",
      "Light shoulder padding for clean architectural lines",
      "Single-breasted horn-style button closure",
      "Breathable full satin lining with functional flap pockets",
      "Care: Dry clean or gentle steam"
    ]
  },
  {
    id: "out-02",
    name: "Colette Cropped Jacket",
    category: "outerwear",
    categoryLabel: "Outerwear",
    collectionKey: "layering",
    price: 529000,
    originalPrice: null,
    colors: [
      { name: "Bone Ivory", hex: "#F5F0E8" },
      { name: "Classic Beige", hex: "#DED0BD" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 25,
    image: "images/Colette-Cropped-Jacket.jpg",
    hoverImage: "",
    description: "A modern cropped jacket featuring clean architectural lines and minimalist front closures. Ideal for pairing with high-waisted bottoms for a balanced, contemporary silhouette.",
    details: [
      "Material: Textured Cotton-Blend Woven Canvas",
      "Modern cropped boxy cut resting at the high waist",
      "Minimalist collarless neckline with clean front placket",
      "Smooth full lining for effortless layering",
      "Care: Gentle hand wash cold or dry clean"
    ]
  }
];

// Curated Editorial Collections for collection.html
const CALLENE_COLLECTION_CATEGORIES = [
  {
    id: "the-essential-tops",
    categoryKey: "tops",
    code: "COLLECTION 01",
    tagline: "The Foundation of Effortless Style",
    title: "The Essential Tops",
    subtitle: "Koleksi atasan esensial bernuansa kontemporer",
    description: "Koleksi atasan serbaguna yang menjadi pilar lemari pakaian modern. Mulai dari kemeja katun poplin berpotongan maskulin-feminin, rompi tailoring berstruktur ramping, hingga camisole sutra matte dengan draping cowl yang menonjolkan keanggunan alami.",
    quote: "Satu atasan berkarakter kuat mampu mengubah cara Anda melangkah seharian penuh.",
    image: "images/Elise-Oversized-shirt.jpg",
    secondaryImage: "images/Leonie-Linen-Blouse.jpg",
    paletteHighlights: ["#FFFFFF", "#DED0BD", "#B49A7C", "#302820"],
    itemCount: "4 Desain Pilihan",
    link: "shop.html?category=tops"
  },
  {
    id: "the-bottom-edit",
    categoryKey: "bottoms",
    code: "COLLECTION 02",
    tagline: "Sculpted Lines, Fluid Movement",
    title: "The Bottom Edit",
    subtitle: "Eksplorasi celana lipit & rok midi berkarakter",
    description: "Kurasi bawahan dengan potongan arsitektural yang menyempurnakan proporsi tubuh. Hadir dalam siluet celana high-waist double pleat yang memperpanjang siluet kaki, palazzo ultra-lebar yang melayang anggun, hingga rok wrap linen asimetris.",
    quote: "Kepercayaan diri bermula dari bawahan yang terasa nyaman dan membebaskan gerak.",
    image: "images/Palais-Pleated-Pants.jpg",
    secondaryImage: "images/Nocturne-Linen-Midi-Skirt.jpg",
    paletteHighlights: ["#B49A7C", "#765C49", "#302820", "#53634E"],
    itemCount: "4 Desain Pilihan",
    link: "shop.html?category=bottoms"
  },
  {
    id: "the-dress-collection",
    categoryKey: "dresses",
    code: "COLLECTION 03",
    tagline: "Sensual Drape & Timeless Femininity",
    title: "The Dress Collection",
    subtitle: "Gaun kontemporer dari siang santai hingga malam berkelas",
    description: "Gaun-gaun dengan siluet feminin abadi yang dirancang untuk transisi mulus dari agenda kampus, kerja studio, hingga perayaan makan malam. Potongan bias-cut sutra yang luwes, gaun kemeja berlipit pinggang, dan gaun kolom maxi yang memancarkan pesona bersahaja.",
    quote: "Kesederhanaan yang tepat selalu meninggalkan kesan yang tak terlupakan.",
    image: "images/Selene-Silk-Slip-Dress.jpg",
    secondaryImage: "images/Margaux-Linen-Dress.jpg",
    paletteHighlights: ["#F5F0E8", "#642D32", "#873F42", "#302820"],
    itemCount: "4 Desain Pilihan",
    link: "shop.html?category=dresses"
  },
  {
    id: "the-layering-edit",
    categoryKey: "knitwear",
    code: "COLLECTION 04",
    tagline: "Tactile Warmth & Breathable Layers",
    title: "The Layering Edit",
    subtitle: "Rajutan mikro & outer ringan adaptif tropis",
    description: "Solusi berpakaian lapis (layering) yang disesuaikan khusus untuk iklim tropis berpadu ruangan berpendingin udara. Rajutan rusuk mikro yang lembut tanpa rasa gatal, atasan polo rajut tanpa lengan beraksen retro, dan sweater rajut tenun terbuka yang bernapas sejuk.",
    quote: "Bermain dengan tekstur rajut adalah seni personalisasi gaya paling intim.",
    image: "images/Clementine-Knit-Cardigan.jpg",
    secondaryImage: "images/Camille-Turtleneck-Top.jpg",
    paletteHighlights: ["#F5F0E8", "#DED0BD", "#344638", "#642D32"],
    itemCount: "4 Desain Pilihan",
    link: "shop.html?category=knitwear"
  }
];

// ==========================================
// Style Recommendation & Outfit Pairings for collection.html
// ==========================================
const CALLENE_STYLE_PAIRINGS = [
  {
    id: "pairing-architectural-workwear",
    code: "STYLE PAIRING 01 — TIMELESS WORKWEAR",
    title: "The Architectural Workwear",
    subtitle: "Kemeja Poplin Oversized & Celana High-Waist Lipit",
    tagline: "Oversized Shirt with a Relaxed Fit",
    description: "Kombinasi klasik kontemporer yang memadukan kemeja katun poplin berpotongan oversized dengan celana lipit ganda (double-pleat) high-waist. Memberikan siluet maskulin-feminin yang percaya diri, leluasa bergerak, dan anggun sepanjang hari kerja hingga coffee run sore hari.",
    quote: "Keseimbangan sejati tercipta saat kelonggaran siluet atasan bertumpu pada potongan celana berstruktur tegas.",
    image: "images/Elise-Oversized-shirt.jpg",
    secondaryImage: "images/Palais-Pleated-Pants.jpg",
    paletteHighlights: ["#FFFFFF", "#B49A7C", "#765C49", "#302820"],
    stylingTip: "Selipkan sisi depan kemeja (French tuck) ke dalam pinggang celana untuk mempertegas proporsi kaki yang lebih jenjang.",
    topId: "top-01", // Élise Oversized Shirt (Rp 349.000)
    bottomId: "bot-01" // Palais Pleated Pants (Rp 429.000)
  },
  {
    id: "pairing-modern-tailored-chic",
    code: "STYLE PAIRING 02 — URBAN ELEVATION",
    title: "The Modern Tailored Chic",
    subtitle: "Vest Tailoring Berstruktur & Celana Straight-Leg Slacks",
    tagline: "Classic Vest with Straight-Leg Pants",
    description: "Vest tailoring modern berpotongan ramping yang dikenakan solo sebagai atasan chic, dipadukan serasi dengan celana lurus bergaris lipatan setrika tengah permanen. Menghasilkan ilusi siluet tubuh lebih tinggi, ramping, dan modern untuk pertemuan profesional maupun makan malam santai.",
    quote: "Potongan tailoring yang pas di tubuh adalah pernyataan keanggunan tanpa perlu banyak kata.",
    image: "images/Aveline-Classic-Vest.jpg",
    secondaryImage: "images/Vendome-Straight-Pants.jpg",
    paletteHighlights: ["#DED0BD", "#765C49", "#302820", "#344638"],
    stylingTip: "Sempurnakan dengan kitten heels berujung lancip atau loafers kulit minimalis untuk sentuhan Parisian chic.",
    topId: "top-03", // Aveline Classic Vest (Rp 389.000)
    bottomId: "bot-04" // Vendôme Straight Pants (Rp 419.000)
  },
  {
    id: "pairing-casual-linen-poetry",
    code: "STYLE PAIRING 03 — RESORT & WEEKEND",
    title: "The Casual Linen Poetry",
    subtitle: "Blus Linen Asimetris & Rok Midi Wrap Draped",
    tagline: "Soft Draping with an Asymmetric Design",
    description: "Pertemuan blus linen murni model lilit (wrap) berkerah kimono dengan rok midi beraksen draperi melambai. Menghadirkan kenyamanan bernapas maksimal khas serat alami Prancis dengan estetika earthy yang menyejukkan hati.",
    quote: "Sentuhan tekstur linen alami membawa ketenangan dalam setiap langkah di akhir pekan.",
    image: "images/Leonie-Linen-Blouse.jpg",
    secondaryImage: "images/Nocturne-Linen-Midi-Skirt.jpg",
    paletteHighlights: ["#F5F0E8", "#B49A7C", "#53634E", "#873F42"],
    stylingTip: "Ikat tali samping dengan simpul pita minimalis dan pasangkan bersama tas anyaman berstruktur netral.",
    topId: "top-04", // Léonie Linen Blouse (Rp 379.000)
    bottomId: "bot-02" // Nocturne Linen Midi Skirt (Rp 389.000)
  },
  {
    id: "pairing-fluid-evening-contrast",
    code: "STYLE PAIRING 04 — EFFORTLESS SULTRY",
    title: "The Fluid Evening Contrast",
    subtitle: "Camisole Sutra Cowl Neck & Palazzo Melayang",
    tagline: "Silky Finish with Wide-Leg Pants",
    description: "Camisole sutra matte dengan draping cowl neck yang lembut di area dada, diimbangi oleh volume dramatis celana palazzo berpotongan ekstra lebar. Menghasilkan kontras tekstur dan proporsi yang memancarkan pesona glamor bersahaja (understated luxury).",
    quote: "Kilau lembut kain sutra dan gerakan bebas celana palazzo adalah definisi elegansi personal.",
    image: "images/Celeste-Cowl-Neck-Top.jpg",
    secondaryImage: "images/Rivoli-Palazzo-Pants.jpg",
    paletteHighlights: ["#F5F0E8", "#642D32", "#B49A7C", "#302820"],
    stylingTip: "Bawa kardigan rajut rusuk Clémentine sebagai layering hangat saat bersantap di restoran berpendingin udara.",
    topId: "top-02", // Céleste Cowl Neck Top (Rp 289.000)
    bottomId: "bot-03" // Rivoli Palazzo Pants (Rp 449.000)
  }
];

// Helper Functions
function formatRupiah(number) {
  return "Rp " + Number(number).toLocaleString("id-ID");
}
