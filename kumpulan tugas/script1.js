let namaToko = "Toko Nara Goods";
let jumlahProduk = 19;
let statusToko = true;

console.log(namaToko);
console.log(jumlahProduk);
console.log(statusToko);

const daftarProduk = [
  { id: 1, 
    nama: "COSRX ALL About snail kit", 
    harga: 551000, 
    kategori: "Skincare", 
    gambar: "corsax.jpeg" 
  },
  { id: 2, 
    nama: "SOME BY MI AHA BHA PHA", 
    harga: 602000, 
    kategori: "Skincare", 
    gambar: "some by me.jpeg" 
  },
  { id: 3, 
    nama: "Beauty of Joseon Anti-Aging set", 
    harga: 737000, 
    kategori: "Skincare", 
    gambar: "beuty jeason 1 set.jpeg" 
  },
  { id: 4, 
    nama: "SKIN1004 Claming All-In-One Set", 
    harga: 587000, 
    kategori: "Skincare", 
    gambar: "skin1004.jpeg" 
  },
  { id: 5, 
    nama: "Estee Lauder Nighttime Experts set", 
    harga: 1495000, 
    kategori: "Skincare", 
    gambar: "este louder.jpeg" 
  },
  { id: 6, 
    nama: "SK-ll Pitera Youth Essentials", 
    harga: 1340000, 
    kategori: "Skincare", 
    gambar: "sk ll.jpeg" 
  },
  { id: 7, 
    nama: "Dior Forever Skin Glow Foundation", 
    harga: 1260000, 
    kategori: "Make up", 
    gambar: "fondition dior.jpeg" 
  },
  { id: 8, 
    nama: "Charlotte Tilbury Airbrush Flawless Finish Powder", 
    harga: 980000, 
    kategori: "Make up", 
    gambar: "bedak padat.jpeg" 
  },
  { id: 9, 
    nama: "Dior Rouge Dior Lipstick", 
    harga: 840000, 
    kategori: "Make up", 
    gambar: "lipstik dior.jpeg" 
  },
  { id: 10, 
    nama: "Natasha Denona I Need A Nude Palette", 
    harga: 1157000, 
    kategori: "Make up", 
    gambar: "palet eye shadow.jpeg" 
  },
  { id: 11, 
    nama: "Chanel Les Beiges Foundation", 
    harga: 1370000, 
    kategori: "Make up", 
    gambar: "fondi channel.jpeg" 
  },
  { id: 12, 
    nama: "Chanel Rouge Coco Lipstick", 
    harga: 1980000, 
    kategori: "Make up", 
    gambar: "lips channel.jpeg" 
  },
  { id: 13, 
    nama: "YSL All Hours Foundation", 
    harga: 1370000, 
    kategori: "Make up", 
    gambar: "ysl fondi.jpeg" 
  },
  { id: 14, 
    nama: "Kérastase Genesis Complete Set", 
    harga: 3053000, 
    kategori: "Hair Care", 
    gambar: "shampo cherastine.jpeg" 
  },
  { id: 15, 
    nama: "Olaplex Complete Hair Set", 
    harga: 3820000, 
    kategori: "Hair Care", 
    gambar: "olaplex shampo.jpeg" 
  },
  { id: 16, 
    nama: "Moroccanoil Complete Hair Set", 
    harga: 2300000, 
    kategori: "Hair Care", 
    gambar: "morocanoil shampo.jpeg" 
  },
  { id: 17, 
    nama: "L'Oréal Professionnel Absolut Repair", 
    harga: 1570000, 
    kategori: "Hair Care", 
    gambar: "loreal shampo.jpeg" 
  },
  { id: 18, 
    nama: "Redken Acidic Bonding Concentrate", 
    harga: 2050000, 
    kategori: "Hair Care", 
    gambar: "redken shampo.jpeg" 
  },
  { id: 19, 
    nama: "Aveda Botanical Repair", 
    harga: 2300000, 
    kategori: "Hair Care", 
    gambar: "aveda shampo.jpeg" 
  }
];
let keranjang = [];

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function tampilkanProduk() {
  const kartuProduk = document.querySelectorAll(".prodk");
  kartuProduk.forEach(function(kartu, index) {
    const tombol = kartu.querySelector("button");
    if (tombol && daftarProduk[index]) {
      tombol.onclick = function() {
        tambahKeranjang(daftarProduk[index].id);
      };
    }
  });
}
function aktifkanPencarian() {
  const inputCari = document.querySelector(".fitur-produk input");
  const selectKategori = document.querySelector(".fitur-produk select");
  const kartuProduk = document.querySelectorAll(".prodk");

  function filterProduk() {
    const kataKunci = inputCari ? inputCari.value.toLowerCase().trim() : "";
    const kategoriDipilih = selectKategori ? selectKategori.value.toLowerCase() : "semua";

    kartuProduk.forEach(function(kartu, index) {
      const data = daftarProduk[index];
      if (!data) return;

      const namaProduk = data.nama.toLowerCase();
      const kategoriProduk = data.kategori.toLowerCase();

      const cocokNama = namaProduk.includes(kataKunci);
      const cocokKategori = kategoriDipilih === "" || kategoriDipilih === "semua" || kategoriProduk === kategoriDipilih;

      if (cocokNama && cocokKategori) {
        kartu.style.display = "block";
      } else {
        kartu.style.display = "none";
      }
    });
  }

  if (inputCari) {
    inputCari.addEventListener("input", filterProduk);
  }
  if (selectKategori) {
    selectKategori.addEventListener("change", filterProduk);
  }
}

function tambahKeranjang(id) {
  const produk = daftarProduk.find(function(item) {
    return item.id === id;
  });
  if (!produk) return;

  const produkAda = keranjang.find(function(item) {
    return item.id === id;
  });
  if (produkAda) {
    produkAda.jumlah++;
  } else {
    keranjang.push({
      id: produk.id,
      nama: produk.nama,
      harga: produk.harga,
      jumlah: 1
    });
  }
  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  const daftarKeranjang = document.getElementById("daftar-keranjang");
  if (!daftarKeranjang) return;

  if (keranjang.length === 0) {
    daftarKeranjang.innerHTML = "Belum ada produk yang dipilih.";
    hitungTotal();
    return;
  }

  let isiKeranjang = "";
  keranjang.forEach(function(item) {
    isiKeranjang += `
      <div class="item-keranjang">
        <div>
          <h3>${item.nama}</h3>
          <p>Harga: ${formatRupiah(item.harga)}</p>
          <p>Jumlah: ${item.jumlah}</p>
          <p>Subtotal: ${formatRupiah(item.harga * item.jumlah)}</p>
        </div>
        <div>
          <button type="button" onclick="kurangiJumlah(${item.id})">-</button>
          <button type="button" onclick="tambahKeranjang(${item.id})">+</button>
          <button type="button" onclick="hapusKeranjang(${item.id})">Hapus</button>
        </div>
      </div>
    `;
  });

  daftarKeranjang.innerHTML = isiKeranjang;
  hitungTotal();
}

function kurangiJumlah(id) {
  const produk = keranjang.find(function(item) {
    return item.id === id;
  });
  if (produk) {
    produk.jumlah--;
    if (produk.jumlah <= 0) {
      hapusKeranjang(id);
    } else {
      tampilkanKeranjang();
    }
  }
}

function hapusKeranjang(id) {
  keranjang = keranjang.filter(function(item) {
    return item.id !== id;
  });
  tampilkanKeranjang();
}

function hitungTotal() {
  let total = 0;
  keranjang.forEach(function(item) {
    total += item.harga * item.jumlah;
  });
  const totalBelanja = document.getElementById("total-belanja");
  if (totalBelanja) {
    totalBelanja.textContent = formatRupiah(total);
  }
}

function buatPesanan() {
  const nama = document.getElementById("nama-pelanggan").value.trim();
  const alamat = document.getElementById("alamat-pelanggan").value.trim();
  const nomor = document.getElementById("nomor-hp").value.trim();
  const metode = document.querySelector('input[name="metode-bayar"]:checked');
  const hasilPesanan = document.getElementById("hasil-pesanan");

  if (keranjang.length === 0) {
    alert("Keranjang belanja masih kosong!");
    return;
  }
  if (nama === "" || alamat === "" || nomor === "") {
    alert("Mohon lengkapi data pemesanan!");
    return;
  }
  if (!metode) {
    alert("Silakan pilih metode pembayaran!");
    return;
  }

  let rincianProduk = "";
  keranjang.forEach(function(item) {
    rincianProduk += `
      <div class="rincian-item">
        <span>${item.nama} x ${item.jumlah}</span>
        <strong>${formatRupiah(item.harga * item.jumlah)}</strong>
      </div>
    `;
  });

  let total = hitungTotalPesanan();
  hasilPesanan.innerHTML = `
    <div class="struk-pesanan">
      <h2>Pesanan Berhasil Dibuat!</h2>
      <p class="ucapan">Terima kasih telah berbelanja di Nara Goods.</p>
      <hr>
      <h3>Data Pemesan</h3>
      <p><strong>Nama:</strong> ${nama}</p>
      <p><strong>Alamat:</strong> ${alamat}</p>
      <p><strong>WhatsApp:</strong> ${nomor}</p>
      <p><strong>Metode Pembayaran:</strong> ${metode.value}</p>
      <hr>
      <h3>Rincian Produk</h3>
      ${rincianProduk}
      <hr>
      <h3 class="total-pesanan">Total Pembayaran: ${formatRupiah(total)}</h3>
      <p class="catatan-pesanan">Pesanan kamu sedang menunggu konfirmasi admin Nara Goods.</p>
    </div>
  `;
hasilPesanan.scrollIntoView({ behavior: "mooth" });
}

function hitungTotalPesanan() {
  let total = 0;
  keranjang.forEach(function(item) {
    total += item.harga * item.jumlah;
  });
  return total;
}

tampilkanProduk();
tampilkanKeranjang();
aktifkanPencarian();
