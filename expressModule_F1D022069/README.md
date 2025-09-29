# Assignment 3 - Week 6: Express.js & Modul Node.js

**sIdentitas**
- Nama : Muhammad Aryan Fathurrahman
- NIM : F1D022069

---

## Deskripsi Tugas
Tugas ini bertujuan untuk membangun aplikasi backend sederhana dengan **Express.js** serta memanfaatkan modularisasi pada **Node.js**.  

Fitur utama yang dibuat antara lain:
- Endpoint root `GET /` untuk menampilkan identitas (nama dan NIM).
- Endpoint kalkulasi `GET /hitung` yang menggunakan fungsi dari modul `utils/math.js` untuk melakukan operasi penjumlahan. Endpoint ini mendukung query string `?a=<angka>&b=<angka>` dengan nilai default `a=10` dan `b=5`.
- Router terpisah untuk data profil, yang terdiri dari:
  - `GET /profile` → menampilkan seluruh data profil dalam bentuk JSON.
  - `GET /profile/:nim` → menampilkan detail profil berdasarkan NIM atau indeks numerik.
- Middleware handler 404 untuk menampilkan pesan ketika rute tidak ditemukan.

### Modularisasi
- Data profil disimpan dalam file `routes/profile.js` sebagai array JavaScript, kemudian dipanggil di `index.js` menggunakan `require("./routes/profile")` dengan `app.use("/profile", profileRouter)`.
- Fungsi matematika (`tambah`) ditempatkan di `utils/math.js` dan diimpor ke `index.js` untuk dipakai di route `/hitung`.

Cara menjalankan secara lokal:

1. Install dependencies, 
2. Jalankan server, lalu buka http://localhost:3000

```bash
npm install
npm start
```

## Dokumentasi Hasil Screenshots

### 1. Endpoint Root `/`
- **Kode**:  
  ![code_1](code_hasil_1.png)  

- **Hasil**:  
  ![hasil_1](hasilAkhir_1.png)  

- **Penjelasan**: Pada endpoint `GET /`, server mengirimkan respons berupa teks sederhana yang menampilkan identitas (Nama dan NIM). Dari hasil screenshot terlihat bahwa saat membuka `http://localhost:3000`, aplikasi menampilkan string identitas sesuai dengan yang diatur di file `index.js`.

---

### 2. Endpoint Kalkulasi `/hitung`
- **Kode**:  
  ![code_2](code_hasil_2.png)  

- **Hasil (default, tanpa query)**:  
  ![hasil_2a](hasilAkhir_2a.png)  

- **Hasil (dengan query `?a=3&b=4`)**:  
  ![hasil_2b](hasilAkhir_2b.png)  

- **Penjelasan**:  
  Endpoint `GET /hitung` memanfaatkan fungsi `tambah` dari modul `utils/math.js`.  
  - Jika query string tidak diberikan, maka otomatis menggunakan nilai default `a=10` dan `b=5`, sehingga hasilnya `10 + 5 = 15` (sesuai screenshot `hasilAkhir_2a.png`).  
  - Jika query string diberikan, misalnya `?a=3&b=4`, maka hasilnya `3 + 4 = 7` (sesuai screenshot `hasilAkhir_2b.png`).  

---

### 3. Endpoint Profil `/profile`
- **Kode**:  
  ![code_3](code_hasil_3.png)  

- **Hasil**:  
  ![hasil_3](hasilAkhir_3.png)  

- **Penjelasan**: Pada endpoint `GET /profile`, server merespons dengan seluruh data profil dalam bentuk JSON. Data profil ini disimpan dalam `routes/profile.js` lalu diexport sebagai router. Screenshot menunjukkan array JSON yang berisi daftar profil berhasil ditampilkan di browser.  

---

### 4. Endpoint Profil Detail `/profile/:nim`
- **Kode**:  
  ![code_4](code_hasil_4.png)  

- **Hasil (profil ditemukan)**:  
  ![hasil_4a](hasilAkhir_4a.png)  

- **Hasil (profil tidak ditemukan)**:  
  ![hasil_4b](hasilAkhir_4b.png)  

- **Penjelasan**: Endpoint ini menerima parameter `:nim`. Server akan mencari data berdasarkan NIM yang dimasukkan:  
  - Jika NIM ada, maka data profil ditampilkan dalam format JSON (contoh pada `hasilAkhir_4a.png`).  
  - Jika NIM tidak ada, maka server membalas dengan JSON berisi pesan `{"message":"Profile tidak ditemukan"}` (contoh pada `hasilAkhir_4b.png`).  

---

### 5. Import Modul
- **Screenshot Import**:  
  ![import](import.png)  

- **Penjelasan**: Screenshot ini menunjukkan proses import modul di `index.js`. Modul `express`, `utils/math.js`, dan router `profile.js` diimpor agar bisa digunakan pada endpoint yang sesuai. Inilah yang memungkinkan aplikasi dipisahkan menjadi beberapa bagian (modularisasi), sehingga kode lebih rapi dan terstruktur.