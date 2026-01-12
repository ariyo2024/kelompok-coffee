let selectedPayment = "";

/* TOGGLE PANEL PEMBAYARAN */
function togglePayment() {
    const panel = document.getElementById("paymentPanel");
    panel.style.display = panel.style.display === "none" ? "block" : "none";
}

/* PILIH METODE PEMBAYARAN */
function selectPayment(name, event) {
    selectedPayment = name;

    document.querySelectorAll(".payment-option").forEach(el => {
        el.classList.remove("active");
    });

    event.currentTarget.classList.add("active");
    document.getElementById("paymentText").innerText = name;
}

function tambah(nama){
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    let item = pesanan.find(p => p.nama === nama);
    if(item) pesanan.push(item);
    localStorage.setItem("pesanan", JSON.stringify(pesanan));
    loadPesanan(); // update tampilan
}

function kurang(nama){
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    let index = pesanan.findIndex(p => p.nama === nama);
    if(index !== -1) pesanan.splice(index, 1);
    localStorage.setItem("pesanan", JSON.stringify(pesanan));
    loadPesanan(); // update tampilan
}

/* LOAD PESANAN DI HALAMAN PEMBAYARAN */
function loadPesanan() {
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    let container = document.getElementById("daftarPesanan");
    container.innerHTML = "";
    let total = 0;

    // Gabungkan item yang sama
    let gabung = {};
    pesanan.forEach(p => {
        if(!gabung[p.nama]){
            gabung[p.nama] = {...p, qty:1};
        } else {
            gabung[p.nama].qty++;
        }
    });

    Object.values(gabung).forEach(item => {
        total += item.harga * item.qty;
        container.innerHTML += `
        <div style="display:flex;align-items:center;margin-bottom:15px;background:white;width:430px;padding:10px;border-radius:10px">
            <img src="${item.gambar}" width="90" style="border-radius:10px;margin-right:10px">
            <div style="flex:1">
    <b class="item-name">${item.nama}</b><br>
    <span class="item-price">Rp ${item.harga}</span> x <span class="qty">${item.qty}</span>
</div>
            <div class="payment-counter">
    <button class="minus-btn" onclick="kurang('${item.nama}')">-</button>
    <span class="counter-value">${item.qty}</span>
    <button class="plus-btn" onclick="tambah('${item.nama}')">+</button>
</div>
        </div>`;
    });

    document.getElementById("totalHarga").innerText = "Rp " + total;
}


function showNotif(type){
    const overlay = document.getElementById("notifOverlay");
    const box = document.getElementById("notifBox");
    const icon = document.getElementById("notifIcon");
    const title = document.getElementById("notifTitle");
    const text = document.getElementById("notifText");
    const btn = document.getElementById("notifBtn");

    overlay.style.display = "flex";
    box.classList.remove("shake");

    if(type === "success"){
        icon.innerHTML = "✔";
        icon.style.color = "#2ecc71";
        title.innerText = "Pembayaran Berhasil";
        text.innerHTML = 
        "Pembayaran berhasil dengan " + selectedPayment +
        "\nSilakan cek di pesanan anda untuk melihat struk lalu scan barcode di kasir";
        btn.innerText = "Continue";
        btn.onclick = closeNotif;
    }else{
        icon.innerHTML = "✖";
        icon.style.color = "#e74c3c";
        title.innerText = "Pembayaran Gagal";
        text.innerText = "Silakan pilih metode pembayaran";
        btn.innerText = "Try Again";
        btn.onclick = () => {
            overlay.style.display = "none";
        };
        box.classList.add("shake");
    }
}

function closeNotif(){
    document.getElementById("notifOverlay").style.display = "none";
}

function bayarSekarang(){
    if(selectedPayment === ""){
        showNotif("error");
        return;
    }

    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    if(pesanan.length === 0) return;

    // SIMPAN HANYA PESANAN TERBARU
    let riwayat = [{
        tanggal: new Date().toISOString(),
        items: pesanan,
        payment: selectedPayment
    }];

    localStorage.setItem("riwayatPesanan", JSON.stringify(riwayat));

    // kosongkan keranjang
    localStorage.removeItem("pesanan");

    showNotif("success");
}

document.addEventListener("DOMContentLoaded", loadPesanan);