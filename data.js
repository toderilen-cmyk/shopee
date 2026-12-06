// Data Awal Terpisah untuk 4 Kategori Produk & Transaksi Shopee Cloud
const DEFAULT_PRODUK = [
  // 1. Makanan Ringan
  { kode: "MKN-001", nama: "Keripik Kaca Pedas Daun Jeruk", kategori: "Makanan Ringan", harga: 18000, stok: 80 },
  { kode: "MKN-002", nama: "Basreng Stik Renyah 250gr", kategori: "Makanan Ringan", harga: 22000, stok: 65 },
  // 2. Skincare & Makeup
  { kode: "SKN-001", nama: "Facial Wash Brightening Niacinamide", kategori: "Skincare & Makeup", harga: 45000, stok: 50 },
  { kode: "SKN-002", nama: "Cushion Matte & Lip Tint Set", kategori: "Skincare & Makeup", harga: 115000, stok: 35 },
  // 3. Peralatan
  { kode: "ALT-001", nama: "Rak Kosmetik & Organizer Meja", kategori: "Peralatan", harga: 55000, stok: 40 },
  { kode: "ALT-002", nama: "Botol Tumbler Stainless Vacuum 500ml", kategori: "Peralatan", harga: 75000, stok: 45 },
  // 4. Alat Elektronik
  { kode: "ELK-001", nama: "TWS Earbuds Bluetooth 5.3 Noise Cancel", kategori: "Alat Elektronik", harga: 185000, stok: 30 },
  { kode: "ELK-002", nama: "Hair Dryer Mini Ion & Catokan Rambut", kategori: "Alat Elektronik", harga: 210000, stok: 20 }
];

const DEFAULT_PELANGGAN = [
  { id: "CST-01", nama: "Rina Wulandari", email: "rina.wulan@gmail.com", kota: "Kupang" },
  { id: "CST-02", nama: "Siti Aminah", email: "siti.aminah@gmail.com", kota: "Bandung" },
  { id: "CST-03", nama: "Budi Santoso", email: "budi.santoso@gmail.com", kota: "Jakarta Selatan" },
  { id: "CST-04", nama: "Andi Pratama", email: "andi.pratama@gmail.com", kota: "Surabaya" }
];

const DEFAULT_TRANSAKSI = [
  { invoice: "INV-2026001", tanggal: "2026-12-01", pelanggan: "Rina Wulandari", kategori: "Makanan Ringan", produk: "Keripik Kaca Pedas Daun Jeruk", qty: 3, total: 54000, status: "Selesai" },
  { invoice: "INV-2026002", tanggal: "2026-12-02", pelanggan: "Siti Aminah", kategori: "Skincare & Makeup", produk: "Cushion Matte & Lip Tint Set", qty: 1, total: 115000, status: "Selesai" },
  { invoice: "INV-2026003", tanggal: "2026-12-04", pelanggan: "Budi Santoso", kategori: "Peralatan", produk: "Botol Tumbler Stainless Vacuum 500ml", qty: 2, total: 150000, status: "Selesai" },
  { invoice: "INV-2026004", tanggal: "2026-12-05", pelanggan: "Andi Pratama", kategori: "Alat Elektronik", produk: "TWS Earbuds Bluetooth 5.3 Noise Cancel", qty: 1, total: 185000, status: "Dikirim" }
];
