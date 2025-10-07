// GANTI '0808' dengan KODE RAHASIA yang Anda inginkan (misalnya tanggal lahir DDMM)
const KODE_RAHASIA = '1210'; 
let kodeYangDiinput = '';

// Elemen-elemen DOM
const inputKodeSpans = document.querySelectorAll('#inputKode span');
const teksWish = document.getElementById('teksWish');
const wishContainer = document.getElementById('wishBox'); // ID dari div wish-box

// Daftar ID Tampilan
const TAMPILAN_IDS = [
    'tampilan_nyapa', 'tampilan_keypad', 'tampilan_konfirmasi', 
    'tampilan_nolak', 'tampilan_makasih', 'tampilan_hbd', 'tampilan_wish'
];


// Fungsi untuk mereset dan menjalankan animasi mengetik
function startTypingAnimation() {
    if (!teksWish || !wishContainer) return;

    // 1. Reset
    teksWish.style.animation = 'none'; 
    teksWish.offsetWidth; // Memicu reflow browser untuk reset
    teksWish.style.width = '0'; 
    wishContainer.classList.remove('typing-done');

    // 2. Kalkulasi Durasi
    const teksContent = teksWish.textContent.trim();
    const teksLength = teksContent.length;
    // Tentukan kecepatan, misal 0.05 detik per karakter
    const duration = teksLength * 0.05; 
    
    // 3. Terapkan Animasi
    teksWish.style.animation = 
        // Animasi Typing (mengubah lebar dari 0 ke 100%)
        `typing ${duration}s steps(${teksLength}, end) forwards,
         /* Animasi Kursor (mulai berkedip setelah typing selesai) */
         blink-caret .75s step-end infinite ${duration}s`; 

    // 4. Setelah Animasi Selesai (setelah 'duration' detik), matikan kursor
    setTimeout(() => {
        wishContainer.classList.add('typing-done');
    }, duration * 1000); 
}

// FUNGSI GANTI TAMPILAN
function gantiTampilan(idTujuan) {
    // Sembunyikan semua tampilan
    TAMPILAN_IDS.forEach(id => {
        document.getElementById(id).classList.remove('aktif');
    });
    
    // Tampilkan tampilan yang dituju
    const idLengkap = `tampilan_${idTujuan}`;
    const tampilanTujuan = document.getElementById(idLengkap);
    if (tampilanTujuan) {
        tampilanTujuan.classList.add('aktif');
    }

    // Aksi Khusus untuk Keypad
    if (idTujuan === 'keypad') {
        kodeYangDiinput = '';
        updateInputTampilan();
    }
    
    // Aksi Khusus untuk Wish (Memulai Typing Animation)
    if (idTujuan === 'wish') {
        startTypingAnimation();
    }
}

// FUNGSI KEYPAD
function masukkanAngka(angka) {
    if (kodeYangDiinput.length < KODE_RAHASIA.length) {
        kodeYangDiinput += angka;
        updateInputTampilan();
    }
}

function hapusAngka() {
    kodeYangDiinput = kodeYangDiinput.slice(0, -1);
    updateInputTampilan();
}

function updateInputTampilan() {
    inputKodeSpans.forEach((span, index) => {
        span.textContent = index < kodeYangDiinput.length ? kodeYangDiinput[index] : ''; 
    });
}

function cekKode() {
    if (kodeYangDiinput.length !== KODE_RAHASIA.length) {
        alert('Kode belum lengkap!');
        return;
    }

    if (kodeYangDiinput === KODE_RAHASIA) {
        // JIKA KODE BENAR, LANJUT KE SCREEN KONFIRMASI
        gantiTampilan('konfirmasi'); 
    } else {
        alert('Kode Salah! Coba lagi ya sayang. 😔');
        kodeYangDiinput = ''; 
        updateInputTampilan();
    }
}

// Inisialisasi: Pastikan Tampilan Nyapa yang muncul pertama kali
document.addEventListener('DOMContentLoaded', () => {
    gantiTampilan('nyapa'); 
});
// =========================================
// FITUR BARU: BALON BERANIMASI (Ditambahkan)
// =========================================

const colors = ['#f7b2b7', '#f28b91', '#ffdde0', '#ffc0cb', '#f08080']; // Palet warna pink coquette

function createBalloon() {
    const balloon = document.createElement('div');
    balloon.classList.add('balon');
    
    // Posisi horizontal acak
    balloon.style.left = Math.random() * 100 + 'vw'; 
    
    // Ukuran acak sedikit berbeda
    const size = Math.random() * 20 + 30; // Ukuran antara 30px dan 50px
    balloon.style.width = size + 'px';
    balloon.style.height = size + 'px';

    // Warna acak dari palet
    balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.borderColor = colors[Math.floor(Math.random() * colors.length)]; // Untuk ekor balon
    balloon.style.setProperty('--balon-color', balloon.style.backgroundColor); // Mengatur custom property
    
    // Set animasi dengan durasi acak
    const duration = Math.random() * 5 + 8; // Durasi antara 8 dan 13 detik
    balloon.style.animation = `terbangBalon ${duration}s ease-in forwards`;

    // Tambahkan ekor balon (pseudo-element CSS akan menggunakan ini)
    // Untuk ini, kita butuh cara agar pseudo-element bisa pakai warna dinamis.
    // Cara paling mudah adalah dengan inject style langsung atau pakai CSS Variable.
    // Kita pakai CSS Variable saja karena sudah didefinisikan di :root
    balloon.style.setProperty('--balon-top-color', balloon.style.backgroundColor); // Warna untuk ekor top

    document.body.appendChild(balloon);

    // Hapus balon setelah animasinya selesai
    balloon.addEventListener('animationend', () => {
        balloon.remove();
    });
}

// Fungsi untuk memulai balon secara berkala
let balloonInterval;
function startBalloonAnimation() {
    // Hentikan interval sebelumnya jika ada
    stopBalloonAnimation(); 
    // Buat balon setiap 1-3 detik
    balloonInterval = setInterval(createBalloon, Math.random() * 2000 + 1000); 
}

// Fungsi untuk menghentikan balon
function stopBalloonAnimation() {
    clearInterval(balloonInterval);
    // Hapus semua balon yang mungkin masih ada
    document.querySelectorAll('.balon').forEach(b => b.remove());
}

// Inisialisasi: Mulai animasi balon saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Pastikan `gantiTampilan('nyapa')` dipanggil pertama kali
    gantiTampilan('nyapa'); 
    startBalloonAnimation(); // Mulai balon di seluruh halaman
});

// Anda mungkin ingin menghentikan/memulai balon di halaman tertentu,
// Misalnya, jika Anda hanya ingin balon muncul di halaman ucapan.
// Jika ingin balon hanya muncul di halaman 'hbd' dan 'wish',
// Anda bisa modifikasi fungsi gantiTampilan() seperti ini:

/*
// MODIFIKASI FUNGSI gantiTampilan() ANDA (JIKA HANYA INGIN BALON DI HALAMAN TERTENTU)
function gantiTampilan(idTujuan) {
    // ... [Kode sebelumnya untuk menyembunyikan/menampilkan tampilan] ...

    // Hentikan balon jika tidak di halaman HBD atau Wish
    if (idTujuan === 'hbd' || idTujuan === 'wish') {
        startBalloonAnimation();
    } else {
        stopBalloonAnimation();
    }

    // ... [Kode lainnya seperti keypad dan typing animation] ...
}
*/
