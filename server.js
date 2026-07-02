const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Agar server bisa membaca data yang diketik siswa di form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Tempat menyimpan data absen sementara (di memori laptop)
let dataAbsenSiswa = [];

// 1. Menampilkan halaman utama website (index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. Memproses data ketika siswa klik tombol "Kirim Absen"
app.post('/absen', (req, res) => {
    const { nama, kelas } = req.body;
    if (nama && kelas) {
        dataAbsenSiswa.push({ 
            nama: nama, 
            kelas: kelas, 
            waktu: new Date().toLocaleString('id-ID') 
        });
        res.send(`<h2>Absen Berhasil! Terima kasih ${nama}.</h2><br><a href="/">Kembali ke Halaman Utama</a>`);
    } else {
        res.send('Data tidak lengkap, silakan coba lagi.');
    }
});

// 3. Halaman rahasia untuk Guru melihat siapa saja yang sudah absen
app.get('/lihat-absen', (req, res) => {
    res.json(dataAbsenSiswa);
});

// Menjalankan server di laptop
app.listen(PORT, () => {
    console.log(`Web sekolah aktif! Buka http://localhost:${PORT}`);
});