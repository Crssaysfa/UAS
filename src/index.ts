 // ====================================================
// PROGRAM PENILAIAN AKHIR MAHASISWA
// ====================================================
import * as readlineSync from "readline-sync"; // untuk membaca ketikan dari keyboard

// ----------  BLOK 1: KONSTANTA (nilai yang tetap)   ----------
const BOBOT_TUGAS: number = 30;      // bobot nilai tugas 30%
const BOBOT_UTS: number = 30;        // bobot nilai UTS 30%
const BOBOT_UAS: number = 40;        // bobot nilai UAS 40%
const TOTAL_PERTEMUAN: number = 18;  // jumlah pertemuan dalam 1 semester
const MIN_HADIR: number = 75;        // kehadiran minimal 75% agar bisa lulus
const NILAI_LULUS: number = 60;      // nilai akhir minimal agar lulus
const MIN_NILAI_UAS: number = 50;    // nilai UAS minimal agar lulus

// ---------- BLOK 2: STRUKTUR DATA ----------
// Bentuk data untuk setiap mahasiswa
interface Mahasiswa {
    id: number;          // nomor id (tidak boleh sama) ini nnti akan muncul notif ketika ada yang sama
    nim: string;         // NIM mahasiswa
    nama: string;        // nama mahasiswa
    matkul: string;      // mata kuliah
    nilaiTugas: number;  // nilai tugas
    nilaiUTS: number;    // nilai UTS
    nilaiUAS: number;    // nilai UAS
    hadir: number;       // jumlah pertemuan yang dihadiri
}

// ---------- BLOK 3: DATA AWAL ----------
// Array untuk menyimpan semua data mahasiswa (disimpan di memori)
const daftarMahasiswa: Mahasiswa[] = [
    { id: 1, nim: "263140707111001", nama: "Andi Pratama", matkul: "Pemrograman Dasar", nilaiTugas: 85, nilaiUTS: 80, nilaiUAS: 90, hadir: 17 },
    { id: 2, nim: "263140707111002", nama: "Budi Santoso", matkul: "Pemrograman Dasar", nilaiTugas: 70, nilaiUTS: 65, nilaiUAS: 60, hadir: 15 },
    { id: 3, nim: "263140707111003", nama: "Citra Lestari", matkul: "Bahasa Inggris", nilaiTugas: 90, nilaiUTS: 88, nilaiUAS: 92, hadir: 18 },
    { id: 4, nim: "263140707111004", nama: "Dewi Anggraini", matkul: "Pancasila", nilaiTugas: 60, nilaiUTS: 55, nilaiUAS: 45, hadir: 12 },
    { id: 5, nim: "263140707111005", nama: "Eko Wijaya", matkul: "Bahasa Inggris", nilaiTugas: 78, nilaiUTS: 80, nilaiUAS: 75, hadir: 13 }
];

// Penghitung id untuk data baru (pakai let karena nilainya berubah)
let idBerikutnya: number = 6;

// ---------- BLOK 4: FUNGSI MENU DAN INPUT ANGKA ----------
// Fungsi tanpa parameter dan tanpa return (void): menampilkan menu utama
function tampilkanMenu(): void {
    console.log("");
    console.log("===== PENILAIAN AKHIR MAHASISWA =====");
    console.log("1. Tambah data");
    console.log("2. Tampilkan semua data");
    console.log("3. Lihat detail berdasarkan ID");
    console.log("4. Ubah data");
    console.log("5. Hapus data");
    console.log("6. Cari data");
    console.log("0. Keluar");
    console.log("=====================================");
}

// Fungsi untuk meminta angka dari pengguna, diulang terus sampai inputnya benar
// bulat = true artinya angka harus bulat (tanpa koma)
function tanyaAngka(pertanyaan: string, min: number, max: number, bulat: boolean): number {
    while (true) {
        const jawaban: string = readlineSync.question(pertanyaan).trim(); // ambil jawaban
        const angka: number = Number(jawaban);                           // ubah jadi angka

        if (jawaban === "" || isNaN(angka)) {        // kosong atau bukan angka
            console.log("Harus diisi angka ya.");
        } else if (angka < min || angka > max) {     // di luar batas
            console.log("Angka harus antara " + min + " sampai " + max + ".");
        } else if (bulat && angka % 1 !== 0) {       // harus bulat tapi ada komanya
            console.log("Angka harus bulat (tanpa koma).");
        } else {
            return angka;                            // input sudah benar
        }
    }
}

// Fungsi untuk meminta teks dari pengguna, diulang terus kalau kosong
function tanyaTeks(pertanyaan: string): string {
    while (true) {
        const jawaban: string = readlineSync.question(pertanyaan).trim();
        if (jawaban === "") {
            console.log("Tidak boleh kosong.");
        } else {
            return jawaban;
        }
    }
}

// Fungsi untuk mengecek apakah NIM sudah ada di daftar (true kalau sudah ada)
function nimSudahAda(nim: string): boolean {
    for (const mhs of daftarMahasiswa) {
        if (mhs.nim === nim) {
            return true;
        }
    }
    return false;
}

// Fungsi untuk menambah data mahasiswa baru
function tambahData(): void {
    console.log("");
    console.log("--- TAMBAH DATA MAHASISWA ---");

    // NIM tidak boleh sama dengan data yang sudah ada
    let nim: string = tanyaTeks("NIM                  : ");
    while (nimSudahAda(nim)) {
        console.log("NIM " + nim + " sudah terdaftar, gunakan NIM lain.");
        nim = tanyaTeks("NIM                  : ");
    }

    const nama: string = tanyaTeks("Nama                 : ");
    const matkul: string = tanyaTeks("Mata kuliah         : ");
    const nilaiTugas: number = tanyaAngka("Nilai tugas (0-100)  : ", 0, 100, false);
    const nilaiUTS: number = tanyaAngka("Nilai UTS (0-100)    : ", 0, 100, false);
    const nilaiUAS: number = tanyaAngka("Nilai UAS (0-100)    : ", 0, 100, false);
    const hadir: number = tanyaAngka("Jumlah hadir (0-" + TOTAL_PERTEMUAN + ")  : ", 0, TOTAL_PERTEMUAN, true);

    const mhsBaru: Mahasiswa = {
        id: idBerikutnya,
        nim: nim,
        nama: nama,
        matkul: matkul,
        nilaiTugas: nilaiTugas,
        nilaiUTS: nilaiUTS,
        nilaiUAS: nilaiUAS,
        hadir: hadir
    };

    daftarMahasiswa.push(mhsBaru);   // simpan ke array
    idBerikutnya++;                  // id berikutnya naik 1 supaya tidak ada yang sama

    console.log("");
    console.log("Data berhasil ditambahkan:");
    tampilkanSatu(mhsBaru);
}

// ---------- PROGRAM UTAMA (MENU BERULANG) ----------
// Percobaan Progress 2: menampilkan contoh data supaya fungsi di atas terlihat bekerja
console.log("Contoh data pertama:");
const mhsPertama: Mahasiswa | undefined = daftarMahasiswa[0];   // bisa undefined kalau array kosong
if (mhsPertama !== undefined) {                                  // cek dulu supaya tidak error
    tampilkanSatu(mhsPertama);
} else {
    console.log("Belum ada data mahasiswa.");
}
// hitungRataRata() dibuat oleh Anggota 3 (bagian fungsi perhitungan)
console.log("Rata-rata nilai akhir semua data: " + hitungRataRata(daftarMahasiswa));

let pilihan: string = "";    // tempat menyimpan pilihan menu

// do...while: menu tampil dulu, diulang terus selama pilihan bukan 0
do {
    tampilkanMenu();
    pilihan = readlineSync.question("Pilih menu (0-6): ").trim();

    switch (pilihan) {
        case "1":
            tambahData();
            break;
        case "2":
            tampilkanSemuaData(); // Yang menampilkan semua data dalam tabel
            break;
        case "3":
            lihatDetailBerdasarkanId(); // Yang menampilkan detail data berdasarkan ID
            break;
        case "4":
            ubahData(); // Yang mengubah data mahasiswa
            break;
        case "5":
            hapusData(); 
            break;
        case "6":
            cariData();
            break;
        case "0":
            console.log("Terima kasih, program selesai.");
            break;
        default:
            console.log("Pilihan tidak valid, masukkan angka 0 sampai 6.");
            break;
    }
} while (pilihan !== "0");

// Menghitung nilai akhir berdasarkan bobot tugas, UTS, dan UAS
function nilaiAkhirMhs(mhs: Mahasiswa): number {
    const hasil: number =
        (mhs.nilaiTugas * BOBOT_TUGAS +
            mhs.nilaiUTS * BOBOT_UTS +
            mhs.nilaiUAS * BOBOT_UAS) / 100;
    return Math.round(hasil * 100) / 100;   // bulatkan 2 angka di belakang koma
}

// Menghitung persen kehadiran dari jumlah pertemuan yang dihadiri
function hitungPersenHadir(hadir: number): number {
    const persen: number = (hadir / TOTAL_PERTEMUAN) * 100;
    return Math.round(persen * 10) / 10;    // bulatkan 1 angka di belakang koma
}

// Mengubah nilai akhir menjadi huruf mutu
function hurufMhs(mhs: Mahasiswa): string {
    const nilai: number = nilaiAkhirMhs(mhs);
    if (nilai >= 85) return "A";
    if (nilai >= 70) return "B";
    if (nilai >= 60) return "C";
    if (nilai >= 50) return "D";
    return "E";
}

// Menentukan predikat dari nilai akhir
function tentukanPredikat(nilai: number): string {
    if (nilai >= 85) return "Sangat Baik";
    if (nilai >= 70) return "Baik";
    if (nilai >= 60) return "Cukup";
    return "Kurang";
}

// Menentukan status kelulusan: nilai akhir, kehadiran, dan nilai UAS harus memenuhi syarat
function statusMhs(mhs: Mahasiswa): string {
    const cukupNilai: boolean = nilaiAkhirMhs(mhs) >= NILAI_LULUS;
    const cukupHadir: boolean = hitungPersenHadir(mhs.hadir) >= MIN_HADIR;
    const cukupUAS: boolean = mhs.nilaiUAS >= MIN_NILAI_UAS;
    return (cukupNilai && cukupHadir && cukupUAS) ? "LULUS" : "TIDAK LULUS";
}


// ---------- BLOK 6: FUNGSI TAMPILAN DATA ----------
// Fungsi dengan parameter (void): mencetak garis pemisah sepanjang "panjang" karakter
function tampilkanGaris(panjang: number): void {
    let garis: string = "";
    for (let i = 0; i < panjang; i++) {   // ulangi sebanyak panjang
        garis += "-";                     // tambah satu tanda minus tiap putaran
    }
    console.log(garis);
}

// Fungsi dengan parameter (void): menampilkan detail satu mahasiswa
function tampilkanSatu(mhs: Mahasiswa): void {
    const nilaiAkhir: number = nilaiAkhirMhs(mhs);

    tampilkanGaris(40);
    console.log("ID          : " + mhs.id);
    console.log("NIM         : " + mhs.nim);
    console.log("Nama        : " + mhs.nama);
    console.log("Mata kuliah : " + mhs.matkul);
    console.log("Nilai       : " + mhs.nilaiTugas + " / " + mhs.nilaiUTS + " / " + mhs.nilaiUAS + " (tugas/UTS/UAS)");
    console.log("Kehadiran   : " + mhs.hadir + " dari " + TOTAL_PERTEMUAN + " pertemuan (" + hitungPersenHadir(mhs.hadir) + "%)");
    console.log("Nilai akhir : " + nilaiAkhir + " (" + hurufMhs(mhs) + ")");
    console.log("Predikat    : " + tentukanPredikat(nilaiAkhir));
    console.log("Status      : " + statusMhs(mhs));
    tampilkanGaris(40);
}

for (const mhs of daftarMahasiswa) {
    tampilkanSatu(mhs);
}

// ---------- BLOK 5: FUNGSI PERHITUNGAN ----------
// Fungsi untuk menghitung nilai akhir (mengembalikan hasil hitung)
function hitungNilaiAkhir(tugas: number, uts: number, uas: number): number {
    let nilaiAkhir: number = 0;                // mulai dari 0
    nilaiAkhir += tugas * BOBOT_TUGAS / 100;   // tambah nilai dari tugas
    nilaiAkhir += uts * BOBOT_UTS / 100;       // tambah nilai dari UTS
    nilaiAkhir += uas * BOBOT_UAS / 100;       // tambah nilai dari UAS
    nilaiAkhir -= nilaiAkhir % 1;              // buang angka di belakang koma
    return nilaiAkhir;
}

// Fungsi untuk menentukan huruf mutu (memakai switch)
function tentukanHuruf(nilaiAkhir: number): string {
    let huruf: string = "E";
    const puluhan: number = (nilaiAkhir - nilaiAkhir % 10) / 10;   // contoh: 85 jadi 8

    switch (puluhan) {
        case 10:            // nilai 100
        case 9:             // nilai 90-99
        case 8:             // nilai 80-89 (tiga case ini hasilnya sama)
            huruf = "A";
            break;
        case 7:             // nilai 70-79
            huruf = "B";
            break;
        case 6:             // nilai 60-69
            huruf = "C";
            break;
        case 5:             // nilai 50-59
            huruf = "D";
            break;
        default:            // nilai di bawah 50
            huruf = "E";
            break;
    }
    return huruf;
}

// Fungsi untuk menentukan status lulus atau tidak (if bersarang 3 tingkat)
function tentukanStatus(persenHadir: number, nilaiAkhir: number, nilaiUAS: number): string {
    if (persenHadir >= MIN_HADIR) {               // tingkat 1: kehadiran cukup
        if (nilaiAkhir >= NILAI_LULUS) {          // tingkat 2: nilai akhir cukup
            if (nilaiUAS >= MIN_NILAI_UAS) {      // tingkat 3: nilai UAS cukup
                return "Lulus";
            } else {
                return "Tidak lulus (nilai UAS kurang)";
            }
        } else {
            return "Tidak lulus (nilai akhir kurang)";
        }
    } else {
        return "Tidak lulus (kehadiran kurang)";
    }
}

// Fungsi untuk menghitung rata-rata nilai akhir semua mahasiswa
function hitungRataRata(daftar: Mahasiswa[]): number {
    if (daftar.length === 0) {     // kalau datanya kosong
        return 0;
    }
    let total: number = 0;
    for (const mhs of daftar) {    // ambil mahasiswa satu per satu
        total += nilaiAkhirMhs(mhs);
    }
    let rata: number = total;
    rata /= daftar.length;         // bagi dengan jumlah data
    rata *= 100;                   // dikali 100 supaya 2 angka di belakang koma ikut dibulatkan
    rata = Math.round(rata);       // dibulatkan
    rata /= 100;                   // dikembalikan lagi
    return rata;
}

// ---------- BLOK 7: FITUR READ (Progress 4) ----------

// Mencari posisi mahasiswa berdasarkan id memakai findIndex (hasil -1 kalau tidak ada)
function cariIndexById(id: number): number {
    return daftarMahasiswa.findIndex((m: Mahasiswa) => m.id === id);   // cari id yang cocok
}

// Fungsi tanpa parameter dan tanpa return (void): menampilkan semua data dalam tabel
function tampilkanSemuaData(): void {
    // Penanganan data kosong: beri pesan lalu keluar dari fungsi
    if (daftarMahasiswa.length === 0) {
        console.log("Data masih kosong. Tambah data dulu lewat menu 1.");
        return;
    }

    // Judul dan header tabel
    console.log("");
    console.log("===== DAFTAR SEMUA MAHASISWA =====");
    console.log("No | ID | NIM             | Nama                 | Mata Kuliah       | Akhir | Status");
    tampilkanGaris(95);

    // Pengulangan for biasa: i dipakai sebagai nomor urut tabel
    for (let i: number = 0; i < daftarMahasiswa.length; i++) {
        const mhs: Mahasiswa | undefined = daftarMahasiswa[i];   // ambil data pada posisi ke-i
        if (mhs === undefined) {
            continue;   // lewati kalau data tidak ada
        }
        
        console.log(
            String(i + 1).padEnd(2) + " | " +
            String(mhs.id).padEnd(2) + " | " +
            mhs.nim.padEnd(15) + " | " +
            mhs.nama.padEnd(20) + " | " +
            mhs.matkul.padEnd(17) + " | " +
            String(nilaiAkhirMhs(mhs)).padEnd(5) + " | " +
            statusMhs(mhs)
        );
    }
    tampilkanGaris(95);

    // Hitung jumlah yang lulus memakai forEach
    let jumlahLulus: number = 0;
    daftarMahasiswa.forEach((mhs: Mahasiswa) => {
        if (statusMhs(mhs) === "LULUS") {
            jumlahLulus += 1;   // tambah 1 untuk setiap yang lulus
        }
    });
    console.log("Total data: " + daftarMahasiswa.length + " mahasiswa (lulus: " + jumlahLulus + ")");
}

// Fungsi tanpa parameter dan tanpa return (void): menampilkan detail satu mahasiswa berdasarkan id
function lihatDetailBerdasarkanId(): void {
    // Penanganan data kosong
    if (daftarMahasiswa.length === 0) {
        console.log("Data masih kosong. Tidak ada detail yang bisa ditampilkan.");
        return;
    }

    // Minta id; tanyaAngka sudah menolak input kosong, huruf, dan angka berkoma
    const id: number = tanyaAngka("Masukkan ID mahasiswa: ", 1, 999999, true);

    // Cari posisi data dengan findIndex
    const posisi: number = cariIndexById(id);
    // Ambil data pada posisi tersebut ...
    const mhs: Mahasiswa | undefined = daftarMahasiswa[posisi];

    if (posisi === -1 || mhs === undefined) {
        console.log("Data mahasiswa tidak ditemukan.");
    } else {
        tampilkanSatu(mhs);
    }
}   

// ---------- FITUR UPDATE: UBAH DATA MAHASISWA ----------

function ubahData(): void {
    console.log("");
    console.log("--- UBAH DATA MAHASISWA ---");

    // Cek apakah data mahasiswa tersedia
    if (daftarMahasiswa.length === 0) {
        console.log("Data masih kosong. Tidak ada data yang bisa diubah.");
        return;
    }

    // Meminta ID mahasiswa yang ingin diubah
    const id: number = tanyaAngka("Masukkan ID mahasiswa yang ingin diubah: ", 1, 999999, true);

    // Mencari posisi mahasiswa berdasarkan ID
    const posisi: number = cariIndexById(id);

    // Mengecek apakah ID ditemukan
    if (posisi === -1) {
        console.log("Data mahasiswa dengan ID " + id + " tidak ditemukan.");
        return;
    }

    // Mengambil data mahasiswa yang akan diubah
    const mhs: Mahasiswa | undefined = daftarMahasiswa[posisi];

    if (mhs === undefined) {
        console.log("Data mahasiswa tidak ditemukan.");
        return;
    }

    // Menampilkan data lama sebelum diubah
    console.log("\nData mahasiswa sebelum diubah:");
    tampilkanSatu(mhs);

    console.log("\nMasukkan data mahasiswa yang baru:");

    // Meminta data baru dari pengguna
    let nimBaru: string = tanyaTeks("NIM baru                 : ");

    // Memastikan NIM baru tidak sama dengan NIM mahasiswa lain
    while (daftarMahasiswa.some((data, i) => data.nim === nimBaru && i !== posisi)) {
        console.log("NIM sudah digunakan mahasiswa lain, gunakan NIM berbeda.");
        nimBaru = tanyaTeks("NIM baru                 : ");
    }

    const namaBaru: string = tanyaTeks("Nama baru                : ");
    const matkulBaru: string = tanyaTeks("Mata kuliah baru         : ");
    const nilaiTugasBaru: number = tanyaAngka("Nilai tugas baru (0-100) : ", 0, 100, false);
    const nilaiUTSBaru: number = tanyaAngka("Nilai UTS baru (0-100)   : ", 0, 100, false);
    const nilaiUASBaru: number = tanyaAngka("Nilai UAS baru (0-100)   : ", 0, 100, false);
    const hadirBaru: number = tanyaAngka("Jumlah hadir baru (0-" + TOTAL_PERTEMUAN + "): ", 0, TOTAL_PERTEMUAN, true);

    // Mengubah data lama menjadi data baru
    daftarMahasiswa[posisi] = {
        id: mhs.id,
        nim: nimBaru,
        nama: namaBaru,
        matkul: matkulBaru,
        nilaiTugas: nilaiTugasBaru,
        nilaiUTS: nilaiUTSBaru,
        nilaiUAS: nilaiUASBaru,
        hadir: hadirBaru
    };

    // Menampilkan hasil perubahan
    console.log("\nData mahasiswa berhasil diubah!");
    console.log("Data setelah diubah:");
    tampilkanSatu(daftarMahasiswa[posisi]);
}

function hapusData(): void {
    console.log("");
    console.log("--- HAPUS DATA MAHASISWA ---");

    // Cek apakah data mahasiswa tersedia
    if (daftarMahasiswa.length === 0) {
        console.log("Data masih kosong. Tidak ada data yang bisa dihapus.");
        return;
    }

    // Meminta ID mahasiswa yang ingin dihapus
    const id: number = tanyaAngka("Masukkan ID mahasiswa yang ingin dihapus: ", 1, 999999, true);

    // Mencari posisi mahasiswa berdasarkan ID
    const posisi: number = cariIndexById(id);

    // Mengecek apakah ID ditemukan
    if (posisi === -1) {
        console.log("Data mahasiswa dengan ID " + id + " tidak ditemukan.");
        return;
    }

    // Mengambil data mahasiswa yang akan dihapus
    const mhs: Mahasiswa | undefined = daftarMahasiswa[posisi];

    if (mhs === undefined) {
        console.log("Data mahasiswa tidak ditemukan.");
        return;
    }

    // Menampilkan data yang akan dihapus
    console.log("\nData mahasiswa yang akan dihapus:");
    tampilkanSatu(mhs);

    // Minta konfirmasi sebelum menghapus
    const konfirmasi: string = tanyaTeks("Yakin ingin menghapus data ini? (y/n): ").toLowerCase();

    if (konfirmasi === "y") {
        daftarMahasiswa.splice(posisi, 1);   // hapus 1 data pada posisi tersebut
        console.log("\nData mahasiswa dengan ID " + id + " berhasil dihapus!");
    } else {
        console.log("\nPenghapusan dibatalkan.");
    }
}

// ---------- FITUR CARI DATA (Progress 6) ----------

// Mengecek apakah satu mahasiswa cocok dengan kata yang dicari (true kalau cocok)
function cocokDenganKata(mhs: Mahasiswa, kata: string): boolean {
    const kataKecil: string = kata.toLowerCase();   // ubah kata yang dicari jadi huruf kecil semua

    const cocokNama: boolean = mhs.nama.toLowerCase().includes(kataKecil);
    const cocokNim: boolean = mhs.nim.includes(kata);
    const cocokMatkul: boolean = mhs.matkul.toLowerCase().includes(kataKecil);

    return cocokNama || cocokNim || cocokMatkul;
}

// Fungsi untuk mencari data mahasiswa berdasarkan nama, NIM, atau mata kuliah
function cariData(): void {
    // Penanganan data kosong
    if (daftarMahasiswa.length === 0) {
        console.log("Data masih kosong. Tambah data dulu lewat menu 1.");
        return;
    }

    console.log("");
    console.log("--- CARI DATA MAHASISWA ---");
    const kata: string = tanyaTeks("Masukkan nama / NIM / mata kuliah: ");

    // Kumpulkan semua mahasiswa yang cocok ke array baru
    const hasil: Mahasiswa[] = daftarMahasiswa.filter((mhs: Mahasiswa) => cocokDenganKata(mhs, kata));

    if (hasil.length === 0) {
        console.log("Data dengan kata \"" + kata + "\" tidak ditemukan.");
        return;
    }

    console.log("");
    console.log("Ditemukan " + hasil.length + " data:");
    for (const mhs of hasil) {
        tampilkanSatu(mhs);
    }
}