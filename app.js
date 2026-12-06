// State Management Multi-Tabel Kategori (Makanan Ringan, Skincare & Makeup, Peralatan, Alat Elektronik)
let produkList = JSON.parse(localStorage.getItem('shopee_produk_v2')) || [...DEFAULT_PRODUK];
let pelangganList = JSON.parse(localStorage.getItem('shopee_pelanggan_v2')) || [...DEFAULT_PELANGGAN];
let transaksiList = JSON.parse(localStorage.getItem('shopee_transaksi_v2')) || [...DEFAULT_TRANSAKSI];

let salesChartInstance = null;
let categoryChartInstance = null;

function saveAllData() {
  localStorage.setItem('shopee_produk_v2', JSON.stringify(produkList));
  localStorage.setItem('shopee_pelanggan_v2', JSON.stringify(pelangganList));
  localStorage.setItem('shopee_transaksi_v2', JSON.stringify(transaksiList));
}

document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('user-badge').innerText = document.getElementById('login-role').value;
  document.getElementById('login-screen').classList.add('hidden');
  refreshAllViews();
});

function logout() {
  document.getElementById('login-screen').classList.remove('hidden');
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.getElementById('tab-' + tabName).classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('bg-white/20'));
  const activeBtn = document.getElementById('nav-' + tabName);
  if (activeBtn) activeBtn.classList.add('bg-white/20');

  if (tabName === 'dashboard') updateCharts();
}

// Render 4 Tabel Produk Terpisah
function renderProduk() {
  const bodies = {
    "Makanan Ringan": document.getElementById('tbody-prod-makanan'),
    "Skincare & Makeup": document.getElementById('tbody-prod-skincare'),
    "Peralatan": document.getElementById('tbody-prod-alat'),
    "Alat Elektronik": document.getElementById('tbody-prod-elektronik')
  };
  const counts = { "Makanan Ringan": 0, "Skincare & Makeup": 0, "Peralatan": 0, "Alat Elektronik": 0 };

  Object.values(bodies).forEach(tb => { if (tb) tb.innerHTML = ''; });

  produkList.forEach((p, idx) => {
    const targetBody = bodies[p.kategori];
    if (targetBody) {
      counts[p.kategori]++;
      targetBody.innerHTML += `
        <tr class="hover:bg-gray-50">
          <td class="p-2.5 font-mono text-xs text-gray-500">${p.kode}</td>
          <td class="p-2.5 font-semibold text-gray-800">${p.nama}</td>
          <td class="p-2.5">Rp ${p.harga.toLocaleString('id-ID')}</td>
          <td class="p-2.5 font-medium ${p.stok < 10 ? 'text-red-600' : 'text-gray-700'}">${p.stok} pcs</td>
          <td class="p-2.5 text-center space-x-2">
            <button onclick="editProduk(${idx})" class="text-blue-600 hover:underline text-xs font-medium">Edit</button>
            <button onclick="hapusProduk(${idx})" class="text-red-600 hover:underline text-xs font-medium">Hapus</button>
          </td>
        </tr>
      `;
    }
  });

  document.getElementById('badge-prod-makanan').innerText = counts["Makanan Ringan"] + " Item";
  document.getElementById('badge-prod-skincare').innerText = counts["Skincare & Makeup"] + " Item";
  document.getElementById('badge-prod-alat').innerText = counts["Peralatan"] + " Item";
  document.getElementById('badge-prod-elektronik').innerText = counts["Alat Elektronik"] + " Item";
}

document.getElementById('form-produk').addEventListener('submit', function(e) {
  e.preventDefault();
  const editIdx = parseInt(document.getElementById('edit-produk-index').value);
  const nama = document.getElementById('p-nama').value;
  const kategori = document.getElementById('p-kategori').value;
  const harga = Number(document.getElementById('p-harga').value);
  const stok = Number(document.getElementById('p-stok').value);

  const prefixMap = {
    "Makanan Ringan": "MKN",
    "Skincare & Makeup": "SKN",
    "Peralatan": "ALT",
    "Alat Elektronik": "ELK"
  };

  if (editIdx >= 0) {
    produkList[editIdx] = { ...produkList[editIdx], nama, kategori, harga, stok };
    document.getElementById('edit-produk-index').value = -1;
    document.getElementById('btn-submit-produk').innerText = 'Simpan Produk';
  } else {
    const prefix = prefixMap[kategori] || "PRD";
    const kode = prefix + '-' + String(produkList.length + 1).padStart(3, '0');
    produkList.push({ kode, nama, kategori, harga, stok });
  }

  e.target.reset();
  saveAllData();
  refreshAllViews();
});

function editProduk(idx) {
  const p = produkList[idx];
  document.getElementById('edit-produk-index').value = idx;
  document.getElementById('p-nama').value = p.nama;
  document.getElementById('p-kategori').value = p.kategori;
  document.getElementById('p-harga').value = p.harga;
  document.getElementById('p-stok').value = p.stok;
  document.getElementById('btn-submit-produk').innerText = 'Update Produk';
}

function hapusProduk(idx) {
  if (confirm('Hapus produk ini dari tabel kategori?')) {
    produkList.splice(idx, 1);
    saveAllData();
    refreshAllViews();
  }
}

// CRUD Pelanggan
function renderPelanggan() {
  const tbody = document.getElementById('tbody-pelanggan');
  tbody.innerHTML = '';
  pelangganList.forEach((c, idx) => {
    tbody.innerHTML += `
      <tr class="hover:bg-gray-50">
        <td class="p-3 font-mono text-xs text-gray-500">${c.id}</td>
        <td class="p-3 font-semibold text-gray-800">${c.nama}</td>
        <td class="p-3 text-gray-600">${c.email}</td>
        <td class="p-3 text-gray-600">${c.kota}</td>
        <td class="p-3 text-center">
          <button onclick="hapusPelanggan(${idx})" class="text-red-600 hover:underline text-xs font-medium">Hapus</button>
        </td>
      </tr>
    `;
  });
}

document.getElementById('form-pelanggan').addEventListener('submit', function(e) {
  e.preventDefault();
  const id = 'CST-' + String(pelangganList.length + 1).padStart(2, '0');
  pelangganList.push({
    id,
    nama: document.getElementById('c-nama').value,
    email: document.getElementById('c-email').value,
    kota: document.getElementById('c-kota').value
  });
  e.target.reset();
  saveAllData();
  refreshAllViews();
});

function hapusPelanggan(idx) {
  if (confirm('Hapus data pelanggan ini?')) {
    pelangganList.splice(idx, 1);
    saveAllData();
    refreshAllViews();
  }
}

// Transaksi Checkout & Distribusi ke 4 Tabel Transaksi
function populateTransaksiDropdowns() {
  const selPel = document.getElementById('t-pelanggan');
  const selProd = document.getElementById('t-produk');
  selPel.innerHTML = pelangganList.map(c => `<option value="${c.nama}">${c.nama} (${c.kota})</option>`).join('');
  selProd.innerHTML = produkList.map((p, i) => `<option value="${i}">[${p.kategori}] ${p.nama} - Rp ${p.harga.toLocaleString('id-ID')} (Stok: ${p.stok})</option>`).join('');
}

document.getElementById('form-transaksi').addEventListener('submit', function(e) {
  e.preventDefault();
  const pelanggan = document.getElementById('t-pelanggan').value;
  const prodIdx = parseInt(document.getElementById('t-produk').value);
  const qty = parseInt(document.getElementById('t-jumlah').value);
  const prod = produkList[prodIdx];

  if (!prod || prod.stok < qty) {
    alert('Stok produk tidak mencukupi!');
    return;
  }

  prod.stok -= qty;
  const total = prod.harga * qty;
  const invoice = 'INV-2026' + String(transaksiList.length + 1).padStart(3, '0');
  const today = new Date().toISOString().split('T')[0];

  transaksiList.unshift({
    invoice,
    tanggal: today,
    pelanggan,
    kategori: prod.kategori,
    produk: prod.nama,
    qty,
    total,
    status: 'Selesai'
  });

  e.target.reset();
  document.getElementById('t-jumlah').value = 1;
  saveAllData();
  refreshAllViews();
  alert('Transaksi masuk ke tabel ' + prod.kategori + '! Invoice: ' + invoice);
});

function renderTransaksiDanLaporan() {
  const trxBodies = {
    "Makanan Ringan": document.getElementById('tbody-trx-makanan'),
    "Skincare & Makeup": document.getElementById('tbody-trx-skincare'),
    "Peralatan": document.getElementById('tbody-trx-alat'),
    "Alat Elektronik": document.getElementById('tbody-trx-elektronik')
  };
  const lapBodies = {
    "Makanan Ringan": document.getElementById('lap-tbody-makanan'),
    "Skincare & Makeup": document.getElementById('lap-tbody-skincare'),
    "Peralatan": document.getElementById('lap-tbody-alat'),
    "Alat Elektronik": document.getElementById('lap-tbody-elektronik')
  };
  const catOmzet = { "Makanan Ringan": 0, "Skincare & Makeup": 0, "Peralatan": 0, "Alat Elektronik": 0 };

  Object.values(trxBodies).forEach(tb => { if (tb) tb.innerHTML = ''; });
  Object.values(lapBodies).forEach(tb => { if (tb) tb.innerHTML = ''; });

  let totalOmzet = 0;
  let totalItem = 0;

  transaksiList.forEach(t => {
    totalOmzet += t.total;
    totalItem += t.qty;
    if (catOmzet[t.kategori] !== undefined) catOmzet[t.kategori] += t.total;

    const tbTrx = trxBodies[t.kategori];
    if (tbTrx) {
      tbTrx.innerHTML += `
        <tr class="hover:bg-gray-50">
          <td class="p-2.5 font-mono text-xs font-semibold text-orange-600">${t.invoice}</td>
          <td class="p-2.5 text-gray-600">${t.tanggal}</td>
          <td class="p-2.5 font-medium">${t.pelanggan}</td>
          <td class="p-2.5">${t.produk}</td>
          <td class="p-2.5">${t.qty}</td>
          <td class="p-2.5 font-semibold">Rp ${t.total.toLocaleString('id-ID')}</td>
          <td class="p-2.5"><span class="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full">${t.status}</span></td>
        </tr>
      `;
    }

    const tbLap = lapBodies[t.kategori];
    if (tbLap) {
      tbLap.innerHTML += `
        <tr>
          <td class="p-2 border font-mono text-xs">${t.invoice}</td>
          <td class="p-2 border">${t.tanggal}</td>
          <td class="p-2 border">${t.pelanggan}</td>
          <td class="p-2 border">${t.produk}</td>
          <td class="p-2 border">${t.qty} pcs</td>
          <td class="p-2 border font-semibold">Rp ${t.total.toLocaleString('id-ID')}</td>
        </tr>
      `;
    }
  });

  document.getElementById('total-trx-makanan').innerText = 'Subtotal: Rp ' + catOmzet["Makanan Ringan"].toLocaleString('id-ID');
  document.getElementById('total-trx-skincare').innerText = 'Subtotal: Rp ' + catOmzet["Skincare & Makeup"].toLocaleString('id-ID');
  document.getElementById('total-trx-alat').innerText = 'Subtotal: Rp ' + catOmzet["Peralatan"].toLocaleString('id-ID');
  document.getElementById('total-trx-elektronik').innerText = 'Subtotal: Rp ' + catOmzet["Alat Elektronik"].toLocaleString('id-ID');

  document.getElementById('kpi-produk').innerText = produkList.length;
  document.getElementById('kpi-pelanggan').innerText = pelangganList.length;
  document.getElementById('kpi-transaksi').innerText = transaksiList.length;
  document.getElementById('kpi-pendapatan').innerText = 'Rp ' + totalOmzet.toLocaleString('id-ID');

  document.getElementById('lap-item').innerText = totalItem + ' pcs';
  document.getElementById('lap-trx').innerText = transaksiList.length + ' Pesanan';
  document.getElementById('lap-omzet').innerText = 'Rp ' + totalOmzet.toLocaleString('id-ID');
}

function updateCharts() {
  const categories = ["Makanan Ringan", "Skincare & Makeup", "Peralatan", "Alat Elektronik"];
  const omzetPerCat = categories.map(cat =>
    transaksiList.filter(t => t.kategori === cat).reduce((sum, t) => sum + t.total, 0)
  );
  const stokPerCat = categories.map(cat =>
    produkList.filter(p => p.kategori === cat).reduce((sum, p) => sum + p.stok, 0)
  );

  const ctxSales = document.getElementById('salesChart').getContext('2d');
  if (salesChartInstance) salesChartInstance.destroy();
  salesChartInstance = new Chart(ctxSales, {
    type: 'bar',
    data: {
      labels: categories,
      datasets: [{
        label: 'Omzet (Rp)',
        data: omzetPerCat,
        backgroundColor: ['#f59e0b', '#ec4899', '#10b981', '#2563eb'],
        borderRadius: 6
      }]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
  });

  const ctxCat = document.getElementById('categoryChart').getContext('2d');
  if (categoryChartInstance) categoryChartInstance.destroy();
  categoryChartInstance = new Chart(ctxCat, {
    type: 'doughnut',
    data: {
      labels: categories,
      datasets: [{
        data: stokPerCat,
        backgroundColor: ['#f59e0b', '#ec4899', '#10b981', '#2563eb']
      }]
    },
    options: { responsive: true }
  });
}

function resetDemoData() {
  if (confirm('Kembalikan semua data ke pengaturan awal?')) {
    produkList = [...DEFAULT_PRODUK];
    pelangganList = [...DEFAULT_PELANGGAN];
    transaksiList = [...DEFAULT_TRANSAKSI];
    saveAllData();
    refreshAllViews();
  }
}

function refreshAllViews() {
  renderProduk();
  renderPelanggan();
  populateTransaksiDropdowns();
  renderTransaksiDanLaporan();
  updateCharts();
}

refreshAllViews();
