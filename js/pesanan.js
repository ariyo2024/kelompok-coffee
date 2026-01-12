// 1️⃣ FUNGSI FORMAT TANGGAL (DI ATAS)
function formatTanggalIndonesia(timestamp) {
    const tanggal = new Date(timestamp);

    const hari = [
        "Minggu", "Senin", "Selasa", "Rabu",
        "Kamis", "Jumat", "Sabtu"
    ];

    const bulan = [
        "Januari", "Februari", "Maret", "April",
        "Mei", "Juni", "Juli", "Agustus",
        "September", "Oktober", "November", "Desember"
    ];

    const namaHari = hari[tanggal.getDay()];
    const tgl = tanggal.getDate();
    const namaBulan = bulan[tanggal.getMonth()];
    const tahun = tanggal.getFullYear();

    const jam = String(tanggal.getHours()).padStart(2, "0");
    const menit = String(tanggal.getMinutes()).padStart(2, "0");

    return `🕒 ${namaHari}, ${tgl} ${namaBulan} ${tahun}, ${jam}:${menit}`;
}

// 2️⃣ FUNGSI UTAMA
function tampilkanRiwayatPesanan() {
    const container = document.getElementById("orderList");
    if (!container) return;

    let riwayat = JSON.parse(localStorage.getItem("riwayatPesanan")) || [];
    container.innerHTML = "";

    if (riwayat.length === 0) {
        container.innerHTML = "<b>Belum ada pesanan</b>";
        return;
    }

    riwayat.forEach(batch => {
        let totalBatch = 0;

        // ✅ BUAT HEADER DULU
        const header = document.createElement("div");
        header.classList.add("order-date");
        header.textContent = formatTanggalIndonesia(batch.timestamp);
        container.appendChild(header);

        // Gabungkan item
        const gabung = {};
        batch.items.forEach(item => {
            if (!gabung[item.nama]) {
                gabung[item.nama] = { ...item, qty: 1 };
            } else {
                gabung[item.nama].qty++;
            }
        });

        // Tampilkan item
        Object.values(gabung).forEach(item => {
            totalBatch += item.harga * item.qty;

            const orderItem = document.createElement("div");
            orderItem.classList.add("order-item");

            orderItem.innerHTML = `
                <img src="${item.gambar}" class="order-img">
                <div class="order-text">
                    <div class="item-name">${item.nama}</div>
                    <div class="item-price">Rp ${item.harga} x ${item.qty}</div>
                </div>
            `;

            container.appendChild(orderItem);
        });

        // Total
        const totalDiv = document.createElement("div");
        totalDiv.classList.add("order-total-box");
        totalDiv.innerHTML = `Total Harga : Rp ${totalBatch}`;
        container.appendChild(totalDiv);
    });
}

// 3️⃣ JALANKAN
document.addEventListener("DOMContentLoaded", tampilkanRiwayatPesanan);

function bukaStruk(){
    const overlay = document.getElementById("strukOverlay");
    const box = document.getElementById("strukBox");

    overlay.style.display = "flex";

    // 🔥 RESET ANIMASI
    box.classList.remove("show");
    void box.offsetWidth;
    box.classList.add("show");

    const riwayat = JSON.parse(localStorage.getItem("riwayatPesanan")) || [];
    if (riwayat.length === 0) return;

    const pesanan = riwayat[riwayat.length - 1];

    document.getElementById("strukTanggal").innerText =
        formatTanggalIndonesia(pesanan.timestamp);

    const gabung = {};
    pesanan.items.forEach(item => {
        if (!gabung[item.nama]) {
            gabung[item.nama] = {...item, qty: 1};
        } else {
            gabung[item.nama].qty++;
        }
    });

    let html = "";
    let total = 0;

    Object.values(gabung).forEach(item => {
        const subtotal = item.harga * item.qty;
        total += subtotal;

        html += `
        <div class="struk-item">
            <span>${item.nama} x${item.qty}</span>
            <span>Rp ${subtotal}</span>
        </div>`;
    });

    document.getElementById("strukItems").innerHTML = html;
    document.getElementById("strukTotal").innerHTML = `
        <span>Total</span>
        <span>Rp ${total}</span>
    `;

    // ✅ QR CODE (SATU KALI SAJA)
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: `TOTAL:${total}`,
        width: 160,
        height: 160
    });
}

/* ✅ TUTUP STRUK */
function tutupStruk(){
    document.getElementById("strukOverlay").style.display = "none";
}

/* ✅ SIMPAN STRUK */
function simpanStruk(){
    const struk = document.getElementById("strukBox");

    html2canvas(struk).then(canvas => {
        const link = document.createElement("a");
        link.download = "struk-pesanan.jpg";
        link.href = canvas.toDataURL("image/jpeg", 1.0);
        link.click();
    });
}