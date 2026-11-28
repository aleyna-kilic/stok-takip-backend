// 1. Ürün listesi (C'deki struct dizisinin karşılığı)
const urunler = [
  { id: 1, ad: "Kablosuz Mouse", kategori: "Elektronik", stok: 15, kritikEsik: 5, fiyat: 450 },
  { id: 2, ad: "Mekanik Klavye", kategori: "Elektronik", stok: 3, kritikEsik: 5, fiyat: 1250 },
  { id: 3, ad: "USB-C Kablo", kategori: "Aksesuar", stok: 25, kritikEsik: 10, fiyat: 180 }
];

// 2. Tüm ürünleri listeleme
function urunleriListele() {
  console.log("\n--- GÜNCEL STOK LİSTESİ ---");
  for (const urun of urunler) {
    console.log(`[#${urun.id}] ${urun.ad} (${urun.kategori}) - Stok: ${urun.stok} adet | Fiyat: ${urun.fiyat} TL`);
  }
}

// 3. Yeni ürün ekleme
function urunEkle(ad, kategori, stok, kritikEsik, fiyat) {
  const yeniUrun = {
    id: urunler.length + 1,
    ad: ad,
    kategori: kategori,
    stok: stok,
    kritikEsik: kritikEsik,
    fiyat: fiyat
  };
  urunler.push(yeniUrun);
  console.log(`+ Eklendi: ${ad}`);
}

// 4. Stok giriş/çıkış güncelleme
function stokGuncelle(id, degisimMiktari) {
  for (const urun of urunler) {
    if (urun.id === id) {
      if (urun.stok + degisimMiktari < 0) {
        console.log(`! Hata: ${urun.ad} için yeterli stok yok (Mevcut: ${urun.stok})`);
        return;
      }
      urun.stok += degisimMiktari;
      console.log(`~ Güncellendi: ${urun.ad} yeni stok -> ${urun.stok}`);
      return;
    }
  }
  console.log(`! Hata: #${id} numaralı ürün bulunamadı.`);
}

// 5. Kritik stok altındaki ürünleri raporlama
function kritikStokKontrol() {
  console.log("\n--- KRİTİK STOK UYARISI ---");
  let uyariSayisi = 0;

  for (const urun of urunler) {
    if (urun.stok <= urun.kritikEsik) {
      console.log(`UYARI: ${urun.ad} kritik seviyede! (Kalan: ${urun.stok}, Eşik: ${urun.kritikEsik})`);
      uyariSayisi++;
    }
  }

  if (uyariSayisi === 0) {
    console.log("Kritik seviyede ürün bulunmuyor.");
  }
}

// --- TEST SENARYOSU ---
urunleriListele();
urunEkle("Laptop Standı", "Aksesuar", 4, 5, 600);
stokGuncelle(1, -12);
stokGuncelle(2, -10);
urunleriListele();
kritikStokKontrol();