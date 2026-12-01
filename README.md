# CALLÉNE — Contemporary Womenswear
> **"Elegance, Made Personal."**  
> Website E-Commerce Fashion Wanita Kontemporer berbasis Vanilla HTML5, CSS3, dan Modern JavaScript.

---

## 1. Tentang Brand & Konsep Desain
**CALLÉNE** menghadirkan pakaian sehari-hari dengan sentuhan elegan, minimalis, dan *timeless* bagi perempuan muda (18–25 tahun, mahasiswi dan wanita aktif). Diposisikan sebagai **Affordable Elegance**, website ini mengusung estetika **Editorial Luxury** layaknya majalah mode kontemporer terkemuka dunia dengan *whitespace* luas, tipografi mewah, dan tata letak dinamis.

---

## 2. Struktur Proyek & Halaman
```text
UAS-DATABASE/
├── index.html              # Halaman Utama (Homepage Editorial Luxury Flagship)
├── shop.html               # Halaman Katalog Belanja (Filter Kategori, Rentang Harga, Live Search)
├── collection.html         # Halaman Style Recommendation & Outfit Pairing (4 Set Gaya)
├── product.html            # Halaman Detail Produk Dinamis (?id=1 atau ?id=top-01)
├── about.html              # Kisah Brand, Filosofi, Prinsip Desain, & Nilai (English Copywriting)
├── contact.html            # Layanan Concierge, Lokasi Butik, & FAQ Interaktif
├── README.md               # Dokumentasi Teknis & Panduan Penggunaan
├── css/
│   ├── style.css           # Design tokens, reset, typography, layout, sections, footer
│   ├── components.css      # Product cards, shopping bag drawer, PDP layouts, modals, toasts
│   └── responsive.css      # Breakpoints tablet & smartphone, drawer seluler
└── js/
    ├── products-data.js    # Database produk, harga Rupiah, varian warna, ukuran, & spesifikasi
    ├── cart.js             # State engine Shopping Bag (localStorage, diskon, free shipping)
    ├── search.js           # Modal pencarian cepat instan & saran kata kunci
    ├── main.js             # Navigasi, modal quick-view, filter katalog, editorial koleksi
    └── product-detail.js   # Dynamic PDP controller (gallery zoom, selector warna/ukuran, accordion)
```

---

## 3. Halaman Style Recommendation & Outfit Pairing (`collection.html`)
Menampilkan empat kurasi kombinasi busana wanita kontemporer (atasan + bawahan) dengan foto editorial, deskripsi singkat, arahan styling, pilihan ukuran per item, dan tombol **Add Complete Look to Cart** yang terintegrasi langsung dengan Shopping Bag (`localStorage`):
1. **The Architectural Workwear (Style Pairing 01):**
   - *Kombinasi:* Élise Oversized Shirt (`top-01`) + Palais Pleated High-Waist Trousers (`bot-01`).
   - *Total Harga Set:* Rp 778.000.
2. **The Modern Tailored Chic (Style Pairing 02):**
   - *Kombinasi:* Aveline Tailored Structured Vest (`top-03`) + Vendôme Tailored Straight-Leg Slacks (`bot-04`).
   - *Total Harga Set:* Rp 808.000.
3. **The Casual Linen Poetry (Style Pairing 03):**
   - *Kombinasi:* Léonie Wrap Linen Blouse (`top-04`) + Nocturne Pleated Linen Midi Skirt (`bot-02`).
   - *Total Harga Set:* Rp 768.000.
4. **The Fluid Evening Contrast (Style Pairing 04):**
   - *Kombinasi:* Céleste Draped Cowl Neck Camisole (`top-02`) + Rivoli Relaxed Wide-Leg Palazzo (`bot-03`).
   - *Total Harga Set:* Rp 738.000.

---

## 4. Halaman Detail Produk (`product.html`)
Halaman detail produk dinamis yang merender konten secara otomatis berdasarkan parameter URL query (`?id=...`):
- **Dukungan ID Dinamis:**
  - Format angka (1-based index): `product.html?id=1` (memuat produk pertama), `product.html?id=9`, dsb.
  - Format kode slug: `product.html?id=top-01`, `product.html?id=dre-02`, dsb.
  - Fallback aman ke produk pertama jika ID tidak ditemukan atau kosong.
- **Fitur Unggulan PDP:**
  1. **Galeri Foto Editorial & Zoom:** Tampilan foto utama beresolusi tinggi dengan efek zoom pada kursor (*cursor crosshair zoom*), badge status, dan strip thumbnail multi-sudut pandang.
  2. **Pilihan Warna & Ukuran Interaktif:** Swatch lingkaran warna asli dengan ring seleksi aktif dan pemilih ukuran lengkap (`XS`, `S`, `M`, `L`, `XL`).
  3. **Panduan Ukuran (Size Guide Modal):** Tabel pengukuran presisi dalam satuan sentimeter (lingkar dada, pinggang, pinggul, panjang baju) dan tips fitting.
  4. **Quantity Stepper & Tombol Add to Bag:** Pengatur kuantitas (`-`, angka, `+`) terintegrasi ke `calleneCart.addItem()` dengan feedback animasi instan dan drawer belanja.
  5. **Tombol "Beli Sekarang":** Memicu checkout instan untuk kemudahan transaksi pembeli.
  6. **Accordion Informasi Bahan & Perawatan:** Tab interaktif berisi komposisi serat kain, petunjuk pencucian ramah lingkungan, siluet, serta estimasi pengiriman & garansi tukar ukuran 7 hari.
  7. **Related Products Grid:** Kurasi 4 produk pelengkap dari kategori serasi dengan quick view dan add to bag.

---

## 5. Halaman Tentang Kami (`about.html`)
Manifesto atelier CALLÉNE yang disajikan menggunakan *editorial copywriting* berbahasa Inggris yang natural, elegan, dan *understated*:
1. **Brand Introduction:** *"Modern Femininity, Defined by Subtle Poise"* — Pengenalan identitas atelier, misi pakaian sehari-hari untuk perempuan muda (18–25 tahun), dan posisi *Affordable Elegance*.
2. **Our Story:** *"Born from a Yearning for Considered Simplicity"* — Kisah awal studio di Jakarta melawan laju *fast-fashion* sintetis demi menghadirkan busana serat alami berkualitas tailoring.
3. **Our Philosophy:** *"Affordable Elegance & Quiet Sophistication"* — Konsep *The Considered Wardrobe*, proporsi modular, dan statistik kepercayaan atelier (100% in-house pattern, 70%+ natural fibers, kepuasan 4.9/5).
4. **Our Design Principles:**
   - `01. Architectural Ease` (Garis arsitektural berpadu drape feminin luwes).
   - `02. Tactile Honesty` (Katun poplin, sutra matte, linen bernapas).
   - `03. Considered Versatility` (Busana modular transisi kampus ke acara malam).
   - `04. Timeless Earth Palette` (Spektrum warna bumi yang menenangkan).
5. **Brand Values:**
   - `I. Intentional Craft` (Jahitan French seam & kancing tanduk alami).
   - `II. Transparent Luxury` (Harga jujur tanpa perantara berlebih).
   - `III. Modern Grace` (Kemandirian & kepercayaan diri perempuan muda).
   - `IV. Mindful Longevity` (Koleksi kecil yang tahan dikenakan bertahun-tahun).
6. **A Letter from the Creative Direction:** Catatan personal dari tim studio Jakarta.

---

## 6. Halaman Kontak & Layanan Pelanggan (`contact.html`)
Halaman layanan pelanggan komprehensif yang dirancang untuk asistensi belanja dan styling concierge:
- **Informasi Customer Service:**
  - Jam Layanan: Setiap Hari (Senin – Minggu) 09.00 – 21.00 WIB.
  - Respons Cepat: 5–15 menit selama jam operasional kerja.
  - Cakupan: Konsultasi ukuran pakaian (*fit recommendation*), lacak status pesanan, dan penukaran ukuran (*garansi 7 hari*).
- **Email Kontak Resmi:** `naifacalista@gmail.com` (terhubung langsung via `mailto:`).
- **Social Media Resmi:**
  - WhatsApp: `+6289518179688` (`+62 895-1817-9688`) dengan tautan instan `https://wa.me/6289518179688`.
  - Instagram: `@naifarahmaa_` dengan tautan langsung `https://instagram.com/naifarahmaa_`.
- **Formulir Kontak Terhubung Langsung ke WhatsApp:**
  - Input Nama Lengkap (validasi wajib diisi, minimal 2 karakter, format alfabet).
  - Input Email (validasi format email regex valid).
  - Input Pesan (validasi minimal 5 karakter dengan counter karakter real-time).
  - **Direct WhatsApp Connection:** Saat formulir divalidasi dan dikirim, sistem secara langsung (*direct synchronous redirect*) membuka jendela chat WhatsApp resmi `+62 895-1817-9688` dengan pesan yang telah disusun rapi tanpa terhalang pop-up blocker.
  - **Kotak Konfirmasi Visual:** Menyediakan tombol cadangan *Buka WhatsApp* dan tombol alternatif kirim via email.

---

## 7. Identitas Visual & Palet Warna
- **Warna Dominan (Neutral & Earth Tone ~60%):**
  - Ivory: `#F5F0E8` (Latar belakang utama, kesan hangat dan lapang)
  - Beige: `#DED0BD` (Border halus, aksen sekunder)
  - White: `#FFFFFF` (Kartu produk, panel modal kontras)
- **Aksen Utama (Mocha, Espresso, Taupe ~20%):**
  - Espresso: `#302820` (Teks utama, tombol primer, kontras tinggi)
  - Mocha: `#765C49` (Aksen judul, tombol sekunder)
  - Taupe: `#B49A7C` (Label kategori, border tag)
- **Aksen Khusus (~10% masing-masing):**
  - Deep Burgundy: `#642D32` & Muted Brick: `#873F42` (Badge Bestseller, diskon, sorotan editorial)
  - Forest Green: `#344638` & Olive: `#53634E` (Aksen keberlanjutan & status pengiriman)

### Tipografi
- **Headings & Logo:** `Cormorant Garamond` (Google Fonts, serif proporsional elegan).
- **Body & Spesifikasi:** `Inter` (Google Fonts, sans-serif bersih, modern, dan mudah dibaca).
- **Navigasi & Eyebrows:** Sans-serif *all-caps* dengan *letter-spacing* terukur (0.12em–0.24em).

---

## 8. Fitur Interaktif Unggulan
1. **Slide-Over Shopping Bag Drawer:**
   - Panel keranjang belanja geser dari kanan layar, tersimpan di `localStorage`.
   - Pelacak progres *Gratis Ongkir* dinamis (threshold Rp 500.000).
   - Pengatur kuantitas (+ / -), hapus item, dan kode voucher promo (`CALLENE10` untuk diskon 10%, `ELEGANCE` untuk Rp 50.000).
   - Simulasi *Checkout* dengan modal konfirmasi pesanan mewah.
2. **Quick View Lightbox Modal:**
   - Pratinjau produk langsung dengan galeri foto, pilihan ukuran (XS, S, M, L), pilihan warna (*swatches*), panduan ukuran, dan spesifikasi material.
3. **Instant Search Discovery Overlay:**
   - Pencarian instan global berdasarkan nama produk, kategori, warna, dan deskripsi kain.
4. **Katalog Belanja Interaktif (`shop.html`):**
   - Filter tab kategori (Tops, Bottoms, Dresses, Knitwear).
   - Filter rentang harga ganda (slider harga interaktif & tombol preset cepat).
   - In-page live search dengan tombol clear.
   - Pengurutan dinamis dan active filter chips dengan tombol *Reset Filter*.
5. **Koleksi & Lookbook Editorial (`collection.html`):**
   - Sub-navigasi pil berpindah halus (*smooth scroll* & *scrollspy*).
   - Spreading editorial majalah mode untuk 4 kategori koleksi dan pratinjau kartu produk langsung dengan tombol *Add to Bag*.
6. **Toast Notifications:**
   - Notifikasi elegan saat produk berhasil dimasukkan ke keranjang atau saat mendaftar buletin.

---

## 9. Cara Menjalankan di Visual Studio Code
1. Buka folder `UAS-DATABASE` di **Visual Studio Code**.
2. Anda dapat langsung membuka file `collection.html` atau `index.html`:
   - Klik kanan pada `collection.html` lalu pilih **Open with Live Server** (jika ekstensi Live Server terpasang), atau
   - Buka file `collection.html` langsung melalui *browser* favorit Anda (Chrome, Edge, Firefox, Safari).
3. Seluruh fitur JavaScript berjalan murni di sisi peramban (*client-side*) tanpa memerlukan instalasi Node.js atau server backend tambahan.
