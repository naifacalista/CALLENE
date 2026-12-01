/**
 * CALLISTÉ — Contemporary Womenswear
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
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1560243563-062bfc001d68?q=80&w=900&auto=format&fit=crop",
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
    name: "Rivoli Relaxed Wide-Leg Palazzo",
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
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop",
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
    name: "Vendôme Tailored Straight-Leg Slacks",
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
    image: "https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=900&auto=format&fit=crop",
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
    name: "Sélène Bias-Cut Silk Slip Dress",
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
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=900&auto=format&fit=crop",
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
    name: "Margaux Tiered Linen Prairie Dress",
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
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=900&auto=format&fit=crop",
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
    name: "Delphine Pleated Waist Shirt Dress",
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
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=900&auto=format&fit=crop",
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
    name: "Amélie Minimalist Column Maxi Dress",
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
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=900&auto=format&fit=crop",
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
    name: "Clémentine Fine-Knit Ribbed Cardigan",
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
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=900&auto=format&fit=crop",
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
    name: "Camille Soft Cotton-Cashmere Turtleneck",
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
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=900&auto=format&fit=crop",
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
    name: "Solène Open-Stitch Summer Sweater",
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
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=900&auto=format&fit=crop",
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
    name: "Inès Sleeveless Knit Polo Top",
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
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=900&auto=format&fit=crop",
    description: "Atasan rajut tanpa lengan dengan kerah polo beraksen retro kontemporer. Membawa sentuhan preppy modern yang rapi untuk dipadukan dengan celana pleat maupun rok wrap.",
    details: [
      "Material: Viscose-Stretch Knit halus dan sejuk",
      "Kerah polo bergaris tegas tanpa kancing (open placket)",
      "Potongan panjang pas di atas garis pinggul celana",
      "Serat rajut padat yang tidak menerawang",
      "Warna tidak pudar setelah dicuci"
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
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=900&auto=format&fit=crop",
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
    tagline: "Boyish Oversized Structure Meets Fluid Tailoring",
    description: "Kombinasi klasik kontemporer yang memadukan kemeja katun poplin berpotongan oversized dengan celana lipit ganda (double-pleat) high-waist. Memberikan siluet maskulin-feminin yang percaya diri, leluasa bergerak, dan anggun sepanjang hari kerja hingga coffee run sore hari.",
    quote: "Keseimbangan sejati tercipta saat kelonggaran siluet atasan bertumpu pada potongan celana berstruktur tegas.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=900&auto=format&fit=crop",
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
    tagline: "Structured Vest Silhouette Meets Straight-Leg Fluidity",
    description: "Vest tailoring modern berpotongan ramping yang dikenakan solo sebagai atasan chic, dipadukan serasi dengan celana lurus bergaris lipatan setrika tengah permanen. Menghasilkan ilusi siluet tubuh lebih tinggi, ramping, dan modern untuk pertemuan profesional maupun makan malam santai.",
    quote: "Potongan tailoring yang pas di tubuh adalah pernyataan keanggunan tanpa perlu banyak kata.",
    image: "https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?q=80&w=900&auto=format&fit=crop",
    paletteHighlights: ["#DED0BD", "#765C49", "#302820", "#344638"],
    stylingTip: "Sempurnakan dengan kitten heels berujung lancip atau loafers kulit minimalis untuk sentuhan Parisian chic.",
    topId: "top-03", // Aveline Classic Vest (Rp 389.000)
    bottomId: "bot-04" // Vendôme Tailored Straight-Leg Slacks (Rp 419.000)
  },
  {
    id: "pairing-casual-linen-poetry",
    code: "STYLE PAIRING 03 — RESORT & WEEKEND",
    title: "The Casual Linen Poetry",
    subtitle: "Blus Linen Asimetris & Rok Midi Wrap Draped",
    tagline: "Organic Texture Draping with Asymmetric Movement",
    description: "Pertemuan blus linen murni model lilit (wrap) berkerah kimono dengan rok midi beraksen draperi melambai. Menghadirkan kenyamanan bernapas maksimal khas serat alami Prancis dengan estetika earthy yang menyejukkan hati.",
    quote: "Sentuhan tekstur linen alami membawa ketenangan dalam setiap langkah di akhir pekan.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=900&auto=format&fit=crop",
    paletteHighlights: ["#F5F0E8", "#B49A7C", "#53634E", "#873F42"],
    stylingTip: "Ikat tali samping dengan simpul pita minimalis dan pasangkan bersama tas anyaman berstruktur netral.",
    topId: "top-04", // Léonie Linen Blouse (Rp 379.000)
    bottomId: "bot-02" // Nocturne Wrap Linen Midi Skirt (Rp 389.000)
  },
  {
    id: "pairing-fluid-evening-contrast",
    code: "STYLE PAIRING 04 — EFFORTLESS SULTRY",
    title: "The Fluid Evening Contrast",
    subtitle: "Camisole Sutra Cowl Neck & Palazzo Melayang",
    tagline: "Matte Silk Sheen Counterbalanced by Palazzo Volume",
    description: "Camisole sutra matte dengan draping cowl neck yang lembut di area dada, diimbangi oleh volume dramatis celana palazzo berpotongan ekstra lebar. Menghasilkan kontras tekstur dan proporsi yang memancarkan pesona glamor bersahaja (understated luxury).",
    quote: "Kilau lembut kain sutra dan gerakan bebas celana palazzo adalah definisi elegansi personal.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop",
    paletteHighlights: ["#F5F0E8", "#642D32", "#B49A7C", "#302820"],
    stylingTip: "Bawa kardigan rajut rusuk Clémentine sebagai layering hangat saat bersantap di restoran berpendingin udara.",
    topId: "top-02", // Céleste Cowl Neck Top (Rp 289.000)
    bottomId: "bot-03" // Rivoli Relaxed Wide-Leg Palazzo (Rp 449.000)
  }
];

// Helper Functions
function formatRupiah(number) {
  return "Rp " + Number(number).toLocaleString("id-ID");
}
