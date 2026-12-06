// Isi salah satu atau keduanya untuk mengaktifkan pengiriman langsung.
// Jangan menaruh password, token, atau API key di file publik ini.
window.PORTFOLIO_CONFIG = {
  email: "dhikafrisco@gmail.com", // Ganti dengan alamat email aktifmu
  whatsapp: "6285733542950", // Ganti dengan nomor WA-mu (diawali 62 tanpa tanda + atau 0 di depan)
  web3formsKey: "be2b6739-181f-437b-8581-bc929ba796b4",
  imageUrl: "https://files.catbox.moe/zjfkkf.jpg", // Link URL foto profil (gambar dari web/URL luar, contoh: https://example.com/foto.jpg)

  // GAMBAR PROYEK (PROJECT):
  // Masukkan link URL gambar (https://...) atau path file lokal (contoh: "asset/project1.png")
  // Kosongkan "" jika ingin menggunakan tampilan default monogram/simbol bawaan
  projectImages: {
    1: "", // Gambar Proyek 1: Personal portfolio
    2: "", // Gambar Proyek 2: Daily task board
    3: "", // Gambar Proyek 3: Pengolah nilai siswa
    4: ""  // Gambar Proyek 4: Kalkulator sederhana
  }
};

// Prestasi otomatis: cek asset/prestasi1 sampai asset/prestasi100.
// Naikkan angka ini jika jumlah/nomor gambar melebihi 100.
window.PORTFOLIO_CONFIG.prestasiMax = 100;
