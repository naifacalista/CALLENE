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
    description: "Atasan berkerah kotak (square neck) berpotongan rapi dengan jahitan terstruktur yang pas mengikuti siluet tubuh. Nyaman dipakai langsung maupun dipadukan dengan luaran untuk agenda kerja hingga makan malam.",
    details: [
      "Material: Rajut Katun-Modal bernapas tinggi",
      "Garis leher kotak rapi yang mempertegas tulang selangka",
      "Lapisan ganda di bagian dada agar tidak menerawang",
      "Bahan lentur lembut yang mengikuti gerak tubuh secara alami",
      "Perawatan: Cuci lembut air dingin, keringkan secara mendatar"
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
    description: "Atasan tanpa lengan minimalis berbahan katun campuran tenun yang sejuk dan ringan. Potongan leher bersih dengan jatuh kain rileks sehingga mudah dipadukan dengan celana tailoring, rok, maupun denim.",
    details: [
      "Material: Campuran Katun-Linen tenun yang ringan dan sejuk",
      "Kerah bulat bersih dengan potongan bahu proporsional",
      "Bukaan kancing kecil (keyhole) di bagian belakang leher",
      "Keliman bawah melengkung rapi, cocok dimasukkan atau dibiarkan lepas",
      "Perawatan: Cuci tangan atau putaran lembut dengan air dingin"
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
    description: "Kemeja motif garis klasik berkancing depan dengan kerah tegas dan potongan sedikit longgar. Terbuat dari katun poplin ringan yang sejuk seharian untuk tampilan rapi maupun kasual.",
    details: [
      "Material: 100% Katun Poplin tenun benang warna (yarn-dyed)",
      "Kerah runcing klasik dengan plaket kancing tersembunyi yang rapi",
      "Siluet bahu rileks (dropped-shoulder) yang nyaman bergerak",
      "Manset berkancing yang mudah dilipat untuk gaya santai",
      "Perawatan: Cuci mesin air dingin, setrika uap suhu hangat"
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
    description: "Blus model lilit (wrap) elegan dengan garis leher V yang proporsional dan tali ikat pinggang yang dapat disesuaikan. Lengan jatuhnya yang lembut menghadirkan siluet feminin untuk hari kerja maupun acara santai akhir pekan.",
    details: [
      "Material: Viscose Crepe bertekstur halus dan jatuh lembut",
      "Desain lilit asli dilengkapi kancing pengait tersembunyi di bagian dalam",
      "Tali pinggang ramping panjang untuk menyesuaikan bentuk tubuh",
      "Kain terasa sejuk dan ringan untuk iklim hangat",
      "Perawatan: Cuci lembut air dingin, gantung hingga kering"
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
    description: "Celana pendek tailored berpinggang tinggi (high-waisted) dengan lipitan depan halus dan potongan bukaan kaki A-line yang rapi. Dirancang proporsional agar tetap sejuk di cuaca hangat sekaligus terlihat berkelas.",
    details: [
      "Material: Campuran Katun-Twill berstruktur rapi",
      "Pinggang tinggi dilengkapi saku samping fungsional",
      "Lipitan ganda di bagian depan untuk keleluasaan area paha",
      "Ritsleting tersembunyi dan pengait logam di bagian depan",
      "Perawatan: Cuci mesin air dingin, setrika suhu sedang"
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
    description: "Celana jeans wide-leg berpotongan rileks dengan pinggang tinggi yang menawan dan model lima saku bersih. Terbuat dari denim katun yang lembut namun kokoh untuk kenyamanan pemakaian harian.",
    details: [
      "Material: 100% Katun Denim Non-Stretch yang telah dilembutkan",
      "Pinggang tinggi rapi dilengkapi tempat ikat pinggang klasik",
      "Siluet pipa lebar (wide-leg) penuh dari paha hingga bawah",
      "Jahitan senada minimalis dengan kancing logam antik",
      "Perawatan: Cuci bagian dalam menghadap luar dengan air dingin"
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
    description: "Celana panjang tailored dengan ban pinggang tinggi yang mulus dan garis lipatan depan tegas. Dirancang untuk memanjangkan siluet kaki dan tetap nyaman menemani aktivitas dari meja kerja hingga acara malam.",
    details: [
      "Material: Poly-Rayon Suiting Twill yang sejuk dan jatuh rapi",
      "Bagian depan rata bersih dengan karet tersembunyi di pinggang belakang",
      "Garis lipatan setrika tengah permanen untuk tampilan profesional",
      "Saku samping miring yang dalam dan fungsional",
      "Perawatan: Cuci lembut air dingin, rapikan dengan setrika uap"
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
    description: "Rok A-line klasik berpinggang tinggi dengan siluet bersih dan pengembangan halus di bagian bawah. Bahan katun twill berstruktur menjaga bentuk rok tetap rapi namun terasa ringan dan mudah dipadukan.",
    details: [
      "Material: Katun-Twill berstruktur dengan furing lembut di dalam",
      "Potongan A-line pinggang tinggi untuk proporsi tubuh seimbang",
      "Ritsleting tersembunyi di bagian belakang agar tampak depan mulus",
      "Dilengkapi lapisan celana pendek dalam (inner shorts) agar aman bergerak",
      "Perawatan: Cuci mesin putaran lembut air dingin"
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
    description: "Gaun midi anggun dengan pembentukan pinggang lembut serta rok yang jatuh berayun ringan. Terbuat dari kain bernapas sejuk untuk keanggunan praktis sepanjang hari maupun acara santai.",
    details: [
      "Material: Campuran Katun-Viscose yang lembut dan jatuh luwes",
      "Potongan bodice feminin dengan garis pinggang proporsional",
      "Rok midi mengembang ringan dengan saku samping tersembunyi",
      "Lapisan furing setengah (half-lining) yang sejuk dipakai seharian",
      "Perawatan: Cuci tangan air dingin atau putaran lembut"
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
    description: "Gaun maxi sepanjang mata kaki dengan draping halus dan potongan minimalis yang bersih. Dirancang terasa ringan dan nyaman sekaligus memancarkan keanggunan abadi di momen spesial.",
    details: [
      "Material: Campuran Satin-Crepe Matte yang jatuh mengalir",
      "Garis leher bersih dengan siluet panjang yang anggun",
      "Ritsleting samping tersembunyi untuk tampilan mulus",
      "Bagian atas berlapis penuh (tidak menerawang)",
      "Perawatan: Cuci tangan lembut air dingin atau dry clean"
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
    description: "Atasan rajut bertekstur halus dengan sentuhan lembut dan potongan pas yang rapi. Benangnya sejuk dan ringan sehingga ideal dikenakan langsung maupun dilapis di bawah blazer atau jaket.",
    details: [
      "Material: Rajut Halus Katun Sisir & Viscose yang lembut",
      "Detail rib halus di leher dan keliman agar bentuk tetap awet",
      "Ketebalan rajut ringan yang cocok untuk iklim tropis",
      "Potongan rapi tidak tebal sehingga nyaman untuk layering",
      "Perawatan: Cuci tangan air dingin dan keringkan mendatar"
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
    description: "Kardigan rajut berkancing depan yang tak lekang waktu, terbuat dari benang katun-viscose yang lembut. Dilengkapi detail rib halus dan potongan rileks untuk pelapis harian yang praktis.",
    details: [
      "Material: 65% Katun Sisir, 35% Viscose Rajut",
      "Deretan kancing depan bernuansa tortoiseshell klasik",
      "Manset rib rapi dengan panjang pas di pinggul",
      "Tekstur lembut di kulit tanpa rasa gatal",
      "Perawatan: Cuci dengan laundry bag, keringkan secara mendatar"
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
    description: "Blazer klasik kancing tunggal (single-breasted) dengan kerah lapel rapi dan bantalan bahu ringan. Mudah menyempurnakan paduan celana jeans, gaun, maupun celana bahan untuk kesan berwibawa.",
    details: [
      "Material: Poly-Rayon Tailoring Twill berkualitas premium",
      "Bantalan bahu tipis untuk garis arsitektural yang tegas",
      "Penutup satu kancing bernuansa tanduk klasik",
      "Furing satin penuh yang sejuk dengan saku flap fungsional",
      "Perawatan: Dry clean atau setrika uap lembut"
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
    description: "Jaket cropped modern dengan garis potongan tegas dan bukaan depan minimalis. Sangat serasi dipadukan dengan bawahan berpinggang tinggi untuk menciptakan siluet tubuh yang seimbang dan kontemporer.",
    details: [
      "Material: Kanvas Tenun Campuran Katun bertekstur halus",
      "Potongan boxy pendek (cropped) yang jatuh tepat di pinggang tinggi",
      "Desain leher tanpa kerah (collarless) yang bersih dan modern",
      "Lapisan furing mulus agar mudah dikenakan di atas atasan lain",
      "Perawatan: Cuci tangan lembut air dingin atau dry clean"
    ]
  },

  // ==========================================
  // NEW ADDITIONS BATCH 2 — TOPS (5 Products)
  // ==========================================
  {
    id: "top-09",
    name: "Helena Puff Sleeve Blouse",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 359000,
    originalPrice: 419000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 22,
    image: "images/Helena-Puff-Sleeve-Blouse.jpg",
    hoverImage: "",
    description: "Blus feminin dengan detail lengan puff berkerut lembut dan garis leher yang bersih. Kainnya ringan dan sejuk untuk kenyamanan seharian di kantor maupun saat bersantai sore.",
    details: [
      "Material: Campuran Katun Poplin ringan yang sejuk",
      "Lengan pendek model puff bervolume lembut",
      "Tampak depan bersih, rapi dimasukkan ke dalam rok maupun celana",
      "Tenunan bernapas yang nyaman untuk iklim hangat",
      "Perawatan: Cuci mesin putaran lembut air dingin, setrika uap"
    ]
  },
  {
    id: "top-10",
    name: "Daphne Button Top",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 329000,
    originalPrice: null,
    colors: [
      { name: "Bone Ivory", hex: "#F5F0E8" },
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Essential",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 19,
    image: "images/Daphne-Button-Top.jpg",
    hoverImage: "",
    description: "Atasan harian bergaya tailoring dengan deretan kancing depan yang rapi dan potongan pas badan yang nyaman. Mudah dipadukan dengan denim high-waist, celana pendek, maupun celana kerja.",
    details: [
      "Material: Campuran Katun-Linen tenun yang lembut",
      "Kancing depan minimalis berwarna senada",
      "Pembentukan pinggang halus untuk siluet rapi",
      "Ketebalan kain pas dan tidak menerawang",
      "Perawatan: Cuci tangan atau putaran lembut air dingin"
    ]
  },
  {
    id: "top-11",
    name: "Serena Basic Tee",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 279000,
    originalPrice: null,
    colors: [
      { name: "Crisp White", hex: "#FFFFFF" },
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Essential",
    badgeType: "bestseller",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 48,
    image: "images/Serena-Basic-Tee.jpg",
    hoverImage: "",
    description: "Kaus esensial berkelas yang dibuat dari katun sisir halus bergramasi mantap. Hadir dengan garis leher bulat yang kokoh dan lengan bersih sehingga tetap rapi meski sering dicuci.",
    details: [
      "Material: 100% Katun Sisir Jersey premium",
      "Kerah rib bulat yang rapi dan tidak mudah melar",
      "Kain padat tidak menerawang dengan tekstur halus di kulit",
      "Potongan rileks rapi untuk dipakai tunggal maupun sebagai dalaman blazer",
      "Perawatan: Cuci mesin air dingin, keringkan secara mendatar"
    ]
  },
  {
    id: "top-12",
    name: "Valerie Peplum Top",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 349000,
    originalPrice: 409000,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Muted Brick", hex: "#873F42" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 24,
    image: "images/Valerie-Peplum-Top.jpg",
    hoverImage: "",
    description: "Atasan peplum anggun dengan pinggang yang terbentuk lembut dan bagian bawah sedikit mengembang. Menciptakan siluet feminin seimbang yang serasi dengan celana ramping maupun rok.",
    details: [
      "Material: Tenunan Katun-Viscose yang sejuk dan bernapas",
      "Garis pinggang tegas dengan aksen peplum lembut",
      "Ritsleting tersembunyi di belakang agar tampak depan tetap bersih",
      "Furing ringan agar jatuh kain lebih rapi",
      "Perawatan: Cuci lembut air dingin, gantung hingga kering"
    ]
  },
  {
    id: "top-13",
    name: "Marielle Halter Top",
    category: "tops",
    categoryLabel: "Tops",
    collectionKey: "tops",
    price: 319000,
    originalPrice: null,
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
    reviewsCount: 21,
    image: "images/Marielle-Halter-Top.jpg",
    hoverImage: "",
    description: "Atasan halter-neck minimalis berpotongan bersih yang menonjolkan bahu secara anggun. Terbuat dari kain halus yang sejuk, mudah dipadukan dengan celana tailored maupun rok.",
    details: [
      "Material: Campuran Katun-Viscose sentuhan satin yang lembut",
      "Garis leher halter bersih dengan kancing belakang tersembunyi",
      "Bagian depan berlapis ganda agar nyaman dan tidak menerawang",
      "Jatuh kain rileks untuk cuaca hangat maupun dipadu blazer di malam hari",
      "Perawatan: Cuci tangan lembut air dingin, gantung hingga kering"
    ]
  },

  // ==========================================
  // NEW ADDITIONS BATCH 2 — BOTTOMS (7 Products)
  // ==========================================
  {
    id: "bot-09",
    name: "Harper Cargo Pants",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 449000,
    originalPrice: 519000,
    colors: [
      { name: "Classic Beige", hex: "#DED0BD" },
      { name: "Olive Forest", hex: "#53634E" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Trending",
    badgeType: "featured",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 36,
    image: "images/Harper-Cargo-Pants.jpg",
    hoverImage: "",
    description: "Celana cargo pipa lurus berpotongan rileks dengan saku utilitas yang rapi dan pinggang tinggi yang proporsional. Memadukan kenyamanan harian dengan siluet modern yang bersih.",
    details: [
      "Material: Katun Twill lembut berpermukaan halus",
      "Ban pinggang tinggi dilengkapi ritsleting depan dan kancing",
      "Saku samping model flat-fold berpenutup rapi",
      "Potongan kaki penuh yang serasi dengan sneakers maupun heels",
      "Perawatan: Cuci mesin dengan air dingin"
    ]
  },
  {
    id: "bot-10",
    name: "Celina Pleated Skirt",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 369000,
    originalPrice: null,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 21,
    image: "images/Celina-Pleated-Skirt.jpg",
    hoverImage: "",
    description: "Rok lipit berpotongan tegas dengan pinggang tinggi yang mulus dan gerak A-line yang ringan. Bahan berstruktur menjaga setiap lipatan tetap rapi dari pagi hingga malam.",
    details: [
      "Material: Campuran Poly-Cotton Suiting berstruktur rapi",
      "Lipitan pisau (knife pleats) rapi dengan ban pinggang tinggi",
      "Ritsleting samping tersembunyi dan lapisan celana dalam (inner shorts)",
      "Mudah dipadukan dengan atasan rajut, kemeja, atau blazer",
      "Perawatan: Cuci tangan air dingin, gantung hingga kering"
    ]
  },
  {
    id: "bot-11",
    name: "Ophelia Denim Skirt",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 389000,
    originalPrice: 449000,
    colors: [
      { name: "Classic Indigo", hex: "#3B4D63" },
      { name: "Ecru Denim", hex: "#F5F0E8" },
      { name: "Charcoal Wash", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 26,
    image: "images/Ophelia-Denim-Skirt.jpg",
    hoverImage: "",
    description: "Rok denim pinggang tinggi bergaya klasik dengan jahitan rapi dan belahan depan praktis untuk keleluasaan melangkah. Terbuat dari denim katun lembut yang tangguh untuk pemakaian sehari-hari.",
    details: [
      "Material: 100% Katun Denim ketebalan sedang",
      "Model lima saku klasik dilengkapi tempat ikat pinggang",
      "Belahan depan halus agar langkah terasa leluasa",
      "Panjang serbaguna untuk tampilan kasual maupun semi-formal",
      "Perawatan: Cuci bagian dalam menghadap luar dengan air dingin"
    ]
  },
  {
    id: "bot-12",
    name: "Natalie Linen Shorts",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 319000,
    originalPrice: null,
    colors: [
      { name: "Natural Flax", hex: "#DED0BD" },
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Eco Blend",
    badgeType: "sustainable",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 18,
    image: "images/Natalie-Linen-Shorts.jpg",
    hoverImage: "",
    description: "Celana pendek linen yang sejuk dan ringan dengan pinggang tinggi yang nyaman serta potongan kaki rileks. Dirancang agar tetap adem di hari cerah namun terlihat rapi dan terawat.",
    details: [
      "Material: 100% Campuran Linen-Katun yang bernapas sejuk",
      "Pinggang belakang berkaret dengan bagian depan rata rapi",
      "Saku samping fungsional dilengkapi furing katun yang nyaman",
      "Potongan bawah rileks yang memperindah proporsi tubuh",
      "Perawatan: Cuci lembut air dingin, rapikan dengan uap hangat"
    ]
  },
  {
    id: "bot-13",
    name: "Gabrielle Straight Jeans",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 469000,
    originalPrice: 539000,
    colors: [
      { name: "Vintage Blue", hex: "#4D647D" },
      { name: "Ecru Denim", hex: "#F5F0E8" },
      { name: "Espresso Wash", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 41,
    image: "images/Gabrielle-Straight-Jeans.jpg",
    hoverImage: "",
    description: "Celana jeans potongan lurus (straight-leg) klasik dengan pinggang tinggi yang bersih dan rasa pakai lembut sejak awal. Dirancang untuk memanjangkan siluet kaki dan mudah dipadukan dengan kaus, blus, atau blazer.",
    details: [
      "Material: 99% Katun, 1% Elastane Comfort Denim",
      "Potongan lurus rapi dari pinggul hingga mata kaki",
      "Pinggang tinggi dilengkapi ritsleting logam yang kokoh",
      "Jahitan saku belakang bergaya minimalis",
      "Perawatan: Cuci mesin air dingin dalam kondisi terbalik"
    ]
  },
  {
    id: "bot-14",
    name: "Lucia Pleated Midi Skirt",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 419000,
    originalPrice: null,
    colors: [
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Signature",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 29,
    image: "images/Lucia-Pleated-Midi-Skirt.jpg",
    hoverImage: "",
    description: "Rok midi lipit elegan dengan plisket vertikal halus yang melambai anggun di setiap langkah. Konstruksi pinggang yang rata memberikan hasil akhir bersih dan berkelas.",
    details: [
      "Material: Chiffon-Crepe Matte yang jatuh luwes dengan furing penuh",
      "Lipitan akordeon halus untuk gerakan yang anggun",
      "Karet pinggang tersembunyi untuk kenyamanan sepanjang hari",
      "Panjang sepaha-bawah yang tidak menerawang untuk kerja maupun acara resmi",
      "Perawatan: Cuci tangan lembut air dingin, gantung hingga kering"
    ]
  },
  {
    id: "bot-15",
    name: "Livia Satin Skirt",
    category: "bottoms",
    categoryLabel: "Bottoms",
    collectionKey: "bottoms",
    price: 399000,
    originalPrice: 469000,
    colors: [
      { name: "Champagne Ivory", hex: "#F5F0E8" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Deep Burgundy", hex: "#642D32" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 34,
    image: "images/Livia-Satin-Skirt.jpg",
    hoverImage: "",
    description: "Rok midi satin berpotongan serong (bias-cut) dengan kilau matte lembut yang mengikuti siluet tubuh secara mulus. Mudah dipadukan dengan rajutan hangat di siang hari atau atasan sutra di malam hari.",
    details: [
      "Material: Satin Matte lembut bersentuhan sutra",
      "Potongan bias-cut yang jatuh alami dan luwes",
      "Karet pinggang dalam yang tersembunyi dan nyaman",
      "Hasil akhir halus serta anti-statis",
      "Perawatan: Cuci tangan air dingin dengan deterjen lembut"
    ]
  },

  // ==========================================
  // NEW ADDITIONS BATCH 2 — DRESSES (4 Products)
  // ==========================================
  {
    id: "dre-07",
    name: "Eleanor Shirt Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 489000,
    originalPrice: 559000,
    colors: [
      { name: "Crisp White", hex: "#FFFFFF" },
      { name: "Classic Beige", hex: "#DED0BD" },
      { name: "Olive Forest", hex: "#53634E" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Editor's Pick",
    badgeType: "featured",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 27,
    image: "images/Eleanor-Shirt-Dress.jpg",
    hoverImage: "",
    description: "Gaun kemeja berpotongan rapi dengan kerah klasik, kancing depan penuh, dan sabuk pinggang opsional. Menawarkan tampilan praktis siap pakai yang langsung terlihat rapi untuk kerja maupun akhir pekan.",
    details: [
      "Material: Campuran Katun-Poplin yang sejuk dan bernapas",
      "Plaket kancing depan penuh dengan tali ikat senada",
      "Saku samping fungsional untuk kebutuhan harian",
      "Panjang midi bersih dengan belahan samping tipis",
      "Perawatan: Cuci mesin air dingin, setrika uap hangat"
    ]
  },
  {
    id: "dre-08",
    name: "Isabelle Ruched Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 469000,
    originalPrice: null,
    colors: [
      { name: "Warm Ivory", hex: "#F5F0E8" },
      { name: "Muted Brick", hex: "#873F42" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 20,
    image: "images/Isabelle-Ruched-Dress.jpg",
    hoverImage: "",
    description: "Gaun midi menawan dengan aksen kerut samping lembut yang membentuk tubuh tanpa terasa sempit. Bahan jersey lentur yang ringan jatuh mulus untuk acara makan malam maupun perayaan spesial.",
    details: [
      "Material: Jersey Modal-Stretch yang lembut dan jatuh rapi",
      "Detail kerut halus di bagian pinggang untuk siluet ramping",
      "Bagian atas berlapis ganda agar nyaman dan tidak menerawang",
      "Model slip-on praktis dengan belahan samping tipis",
      "Perawatan: Cuci lembut air dingin, keringkan secara mendatar"
    ]
  },
  {
    id: "dre-09",
    name: "Vivienne Slip Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 499000,
    originalPrice: 579000,
    colors: [
      { name: "Champagne Ivory", hex: "#F5F0E8" },
      { name: "Deep Burgundy", hex: "#642D32" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Bestseller",
    badgeType: "bestseller",
    isNew: true,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 38,
    image: "images/Vivienne-Slip-Dress.jpg",
    hoverImage: "",
    description: "Gaun slip satin berpotongan bias yang jatuh mulus mengikuti siluet tubuh. Tali spageti tipisnya dapat diatur sehingga mudah dikenakan tunggal di malam hari maupun dilapis di bawah blazer.",
    details: [
      "Material: Campuran Satin Viscose berkilau matte lembut",
      "Tali bahu tipis yang dapat disesuaikan panjangnya",
      "Rok midi bias-cut dengan gerak kain yang lembut",
      "Lapisan ganda di area dada",
      "Perawatan: Cuci tangan air dingin, setrika uap ringan"
    ]
  },
  {
    id: "dre-10",
    name: "Amara Tiered Maxi Dress",
    category: "dresses",
    categoryLabel: "Dresses",
    collectionKey: "dresses",
    price: 559000,
    originalPrice: null,
    colors: [
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Forest Green", hex: "#344638" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Limited Edition",
    badgeType: "limited",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 16,
    image: "images/Amara-Tiered-Maxi-Dress.jpg",
    hoverImage: "",
    description: "Gaun maxi bertingkat bernuansa romantis yang terbuat dari campuran katun-linen ringan. Susunan kerut bertingkatnya memberikan keleluasaan bergerak serta kenyamanan sejuk untuk liburan maupun brunch akhir pekan.",
    details: [
      "Material: Voile Katun-Linen sejuk dengan furing katun penuh",
      "Rok maxi tiga tingkat (tiered) yang melambai ringan",
      "Bagian atas rileks dilengkapi saku samping tersembunyi",
      "Kain ringan dan adem untuk cuaca tropis yang hangat",
      "Perawatan: Cuci lembut air dingin, gantung hingga kering"
    ]
  },

  // ==========================================
  // NEW ADDITIONS BATCH 2 — KNITWEAR (2 Products)
  // ==========================================
  {
    id: "knt-07",
    name: "Thea Knit Vest",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 349000,
    originalPrice: null,
    colors: [
      { name: "Oatmeal Beige", hex: "#DED0BD" },
      { name: "Warm Mocha", hex: "#765C49" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S-M", "M-L"],
    badge: "New Arrival",
    badgeType: "new",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 22,
    image: "images/Thea-Knit-Vest.jpg",
    hoverImage: "",
    description: "Rompi rajut rib lembut dengan garis leher V rapi dan potongan tanpa lengan yang rileks. Cocok dikenakan tunggal di cuaca hangat maupun dilapis rapi di atas kemeja katun.",
    details: [
      "Material: Rajut Lembut Katun Sisir & Viscose",
      "Detail rib rapi pada garis leher V dan lingkar lengan",
      "Ketebalan rajut ringan-sedang yang sejuk dipakai",
      "Potongan boxy rileks yang mudah dipadukan untuk layering",
      "Perawatan: Cuci tangan air dingin, keringkan secara mendatar"
    ]
  },
  {
    id: "knt-08",
    name: "Celine Off-Shoulder Knit",
    category: "knitwear",
    categoryLabel: "Knitwear",
    collectionKey: "layering",
    price: 379000,
    originalPrice: 439000,
    colors: [
      { name: "Bone Ivory", hex: "#F5F0E8" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso Noir", hex: "#302820" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Trending",
    badgeType: "featured",
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 31,
    image: "images/Celine-Off-Shoulder-Knit.jpg",
    hoverImage: "",
    description: "Atasan rajut off-shoulder model lipat yang bertekstur rib lembut dan elegan. Mengikuti siluet tubuh dengan nyaman, menghadirkan tampilan chic yang bersahaja untuk makan malam maupun acara sore.",
    details: [
      "Material: Rajut Rib Halus Viscose-Nylon yang lembut",
      "Kerah lipat off-shoulder yang tetap stabil dan nyaman dipakai",
      "Lengan panjang pas badan dengan ujung manset rapi",
      "Rajutan lentur halus tanpa rasa gatal di kulit",
      "Perawatan: Cuci tangan air dingin, rapikan bentuk lalu keringkan mendatar"
    ]
  },

  // ==========================================
  // NEW ADDITIONS BATCH 2 — OUTERWEAR (2 Products)
  // ==========================================
  {
    id: "out-03",
    name: "Margot Trench Coat",
    category: "outerwear",
    categoryLabel: "Outerwear",
    collectionKey: "layering",
    price: 599000,
    originalPrice: 689000,
    colors: [
      { name: "Classic Beige", hex: "#DED0BD" },
      { name: "Sand Taupe", hex: "#B49A7C" },
      { name: "Espresso", hex: "#302820" }
    ],
    sizes: ["S", "M", "L"],
    badge: "Signature",
    badgeType: "featured",
    isNew: true,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 29,
    image: "images/Margot-Trench-Coat.jpg",
    hoverImage: "",
    description: "Mantel trench klasik berkancing ganda (double-breasted) dengan detail storm flap, sabuk pinggang, dan jatuh kain luwes. Terbuat dari gabardine katun ringan yang tahan percikan air untuk tampilan berkelas di berbagai musim.",
    details: [
      "Material: Gabardine Campuran Katun yang ringan dan kokoh",
      "Sabuk pinggang lepas-pasang dengan gesper rapi dan tali manset",
      "Kancing ganda bernuansa tanduk serta saku paspoal dalam",
      "Furing setengah (half-lining) sejuk yang nyaman saat bergerak",
      "Perawatan: Dry clean atau bersihkan lembut dan setrika uap"
    ]
  },
  {
    id: "out-04",
    name: "Adele Linen Blazer",
    category: "outerwear",
    categoryLabel: "Outerwear",
    collectionKey: "layering",
    price: 549000,
    originalPrice: null,
    colors: [
      { name: "Natural Flax", hex: "#DED0BD" },
      { name: "Vanilla Ivory", hex: "#F5F0E8" },
      { name: "Warm Mocha", hex: "#765C49" }
    ],
    sizes: ["XS", "S", "M", "L"],
    badge: "Eco Blend",
    badgeType: "sustainable",
    isNew: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 24,
    image: "images/Adele-Linen-Blazer.jpg",
    hoverImage: "",
    description: "Blazer linen kancing tunggal berpotongan rileks yang dirancang untuk keanggunan di iklim hangat. Serat linen alaminya yang sejuk sangat serasi dipadukan dengan gaun slip, kaus polos, maupun celana bahan senada.",
    details: [
      "Material: 100% Campuran French Linen-Katun yang sejuk",
      "Kerah lapel klasik dengan satu kancing depan senada",
      "Potongan tailored rileks dilengkapi saku flap fungsional",
      "Lapisan furing ringan dan bernapas",
      "Perawatan: Cuci tangan lembut air dingin atau dry clean"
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
