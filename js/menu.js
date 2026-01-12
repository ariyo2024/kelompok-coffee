// ==================== LOCALSTORAGE PESANAN ====================
function getPesanan() {
    return JSON.parse(localStorage.getItem("pesanan")) || [];
}

function setPesanan(data) {
    localStorage.setItem("pesanan", JSON.stringify(data));
}

// ==================== TAMBAH PESANAN ====================
function tambahPesanan(nama, harga, gambar) {
    let pesanan = getPesanan();

    pesanan.push({ nama, harga, gambar });

    setPesanan(pesanan);

    updateTotalMenu(); // total harga langsung update
}

// ==================== HITUNG TOTAL ====================
function hitungTotal() {
    return getPesanan().reduce((total, item) => total + item.harga, 0);
}

// ==================== UPDATE TOTAL DI MENU ====================
function updateTotalMenu() {
    let total = hitungTotal();
    let totalDisplay = document.getElementById("totalDisplay");
    let btnBayar = document.querySelector(".total-wrapper .btn");

    // update teks total
    if (totalDisplay) {
        totalDisplay.innerText = "Total Harga Menu: Rp." + total;
    }

    // aktifkan/matikan tombol bayar
    if (btnBayar) {
        btnBayar.classList.toggle("active", total > 0);
        btnBayar.disabled = total === 0;
        btnBayar.style.cursor = total > 0 ? "pointer" : "not-allowed";
    }
}

// ==================== LOAD SAAT HALAMAN DIBUKA ====================
document.addEventListener("DOMContentLoaded", () => {
    updateTotalMenu();

    // pastikan tombol-tombol Tambah langsung terkoneksi
    document.querySelectorAll(".add-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            // ambil data dari atribut data-*
            let nama = btn.getAttribute("data-nama");
            let harga = parseInt(btn.getAttribute("data-harga"));
            let gambar = btn.getAttribute("data-gambar");

            tambahPesanan(nama, harga, gambar);
        });
    });
});