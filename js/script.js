let selectedPayment = "";

/* TOGGLE PANEL PEMBAYARAN */
function togglePayment(){
    const panel = document.getElementById("paymentPanel");
    panel.style.display = panel.style.display === "none" ? "block" : "none";
}

/* PILIH METODE */
function selectPayment(name, event){
    selectedPayment = name;

    document.querySelectorAll(".payment-option").forEach(el=>{
        el.classList.remove("active");
    });

    event.currentTarget.classList.add("active");
    document.getElementById("paymentText").innerText = name;

    setTimeout(() => {
        document.getElementById("paymentPanel").style.display = "none";
    }, 300);
}

/* LOAD PESANAN */
function loadPesanan(){
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    let container = document.getElementById("daftarPesanan");
    container.innerHTML = "";
    let total = 0;

    let gabung = {};
    pesanan.forEach(p=>{
        if(!gabung[p.nama]){
            gabung[p.nama] = {...p, qty:1};
        }else{
            gabung[p.nama].qty++;
        }
    });

    Object.values(gabung).forEach(item=>{
        total += item.harga * item.qty;
        container.innerHTML += `
        <div style="display:flex;align-items:center;margin-bottom:15px;background:white;width:430px;padding:10px;border-radius:10px">
            <img src="${item.gambar}" width="90" style="border-radius:10px;margin-right:10px">
            <div style="flex:1">
                <b>${item.nama}</b><br>
                Rp ${item.harga} x ${item.qty}
            </div>
            <div>
                <button onclick="kurang('${item.nama}')">-</button>
                <button onclick="tambah('${item.nama}')">+</button>
            </div>
        </div>`;
    });

    document.getElementById("totalHarga").innerText = "Rp " + total;
}

function tambah(nama){
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    let item = pesanan.find(p=>p.nama===nama);
    pesanan.push(item);
    localStorage.setItem("pesanan", JSON.stringify(pesanan));
    loadPesanan();
}

function kurang(nama){
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];
    let index = pesanan.findIndex(p=>p.nama===nama);
    if(index!==-1) pesanan.splice(index,1);
    localStorage.setItem("pesanan", JSON.stringify(pesanan));
    loadPesanan();
}

/* BAYAR */
function bayar(){
    let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];

    if(pesanan.length === 0){
        alert("Belum ada pesanan ganteng");
        return;
    }

    if(selectedPayment === ""){
        alert("Pilih metode pembayaran dulu");
        return;
    }

    localStorage.removeItem("pesanan");
    alert("Pembayaran berhasil dengan " + selectedPayment);
    location.href = "pesanan.html";
}

loadPesanan();
    