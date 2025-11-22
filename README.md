# 🎯 **Nawadata Recruitment Test – JavaScript Solution**

Solusi untuk soal **NDL010 – Sort Character** dan **NDL011 – PSBB**, dibuat menggunakan **JavaScript (Node.js)** sesuai ketentuan dalam dokumen resmi tugas.

---

## 📁 **Project Structure**

```
Nawadata-Test/
│
├── sort_char.js # Solusi untuk NDL010 (Sort Character)
├── psbb.js # Solusi untuk NDL011 (PSBB)
└── README.md # Dokumentasi
```

---

## 🛠 **Requirements**

- **Node.js (versi LTS disarankan)**  
  Unduh di: https://nodejs.org

Tidak ada dependency tambahan, sehingga Anda dapat menjalankan script langsung dari terminal.

---

### 🧩 **Sort Character**

Program ini memproses sebuah kalimat dan menghasilkan daftar huruf vokal dan konsonan berdasarkan aturan:

- Semua huruf diproses sebagai lowercase  
- Spasi diabaikan  
- Karakter non-huruf diabaikan  
- Pengurutan **berdasarkan urutan kemunculan**, bukan alfabet  
- Huruf dipisahkan menjadi *vowel characters* dan *consonant characters*

### ▶️ Cara Menjalankan

```

node sort_char.js

```

Program akan meminta input:

```

Input one line of words (S) :

```

Masukkan contoh:

```

Sample Case

```

### 📤 Contoh Output

Vowel Characters :
aaee

Consonant Characters :
smplcs

---

## 🧮 **PSBB (Pembatasan Sosial Berskala Besar)**

Program menghitung jumlah minimal bus sesuai aturan:

- Kapasitas bus: **4 orang**
- **Satu keluarga tidak boleh dipisah**
- **Satu bus maksimal membawa 2 keluarga**
- Jumlah data pada baris kedua harus sama dengan `n`  
  → jika tidak sama, program menampilkan pesan error:

"Input must be equal with count of family"

### ▶️ Cara Menjalankan
```

node psbb.js

```

Program akan meminta input:

Input the number of families :
Input the number of members in the family (separated by a space) :

### 📤 Contoh Output

Minimum bus required is : 4

---

## 🧠 **Ringkasan Logika Solusi**

### ✔ Sort Character

1. Mengubah input menjadi lowercase  
2. Iterasi per karakter:
   - Jika huruf vokal → masukkan ke string vowel  
   - Jika huruf konsonan → masukkan ke string consonant  
3. Cetak hasil sesuai format

---

### ✔ PSBB

1. Validasi jumlah input keluarga  
2. Hitung jumlah keluarga berdasarkan ukuran (1–4)  
3. Gunakan strategi pairing (greedy):
   - 4 orang → langsung 1 bus  
   - 3 orang → 1 bus, dapat digabung dengan 1 orang  
   - 2 orang → dipasangkan  
   - Sisa 1 orang → maksimal 2 keluarga per bus  
4. Keluarkan jumlah minimum bus

---

# 🚀 **Cara Menjalankan Project**

1. Masuk ke folder project:

```

cd Nawadata-Test

```

2. Jalankan soal 1:

```

node sort_char.js

```

3. Jalankan soal 2:

```

node psbb.js

```

---

# 📘 **Catatan Tambahan**

- Project ini dibuat sesuai format yang diminta:  
**1 project / 1 solution** yang bisa dijalankan sebagai aplikasi.
- Tidak menggunakan library eksternal, sehingga mudah dipindah atau dijalankan di environment mana pun yang memiliki Node.js.
- Format output telah mengikuti contoh dari dokumen tugas.

---

# 🏁 **Selesai**

Project ini telah disusun untuk mudah dipahami, mudah dijalankan, dan sesuai format pengumpulan standar rekrutmen Nawadata.