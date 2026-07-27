# E-Learning Kampus — Domain: E-Learning Kampus

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-Local_Persistence-00b894)

> Platform belajar online kampus yang memungkinkan mahasiswa melihat daftar mata kuliah, membuka materi, mengunggah foto tugas, dan memantau progres belajar — semuanya tersimpan lokal di perangkat.

---

## 📸 Screenshots

| Login Screen | Beranda | Detail Matkul |
|:---:|:---:|:---:|
| ![Login](assets/login.png) | ![Home](assets/home.png) | ![Feature](assets/feature.png) |

> Ambil screenshot dari HP kamu sendiri saat testing dan taruh di `assets/screenshots/`.

---

## ✨ Fitur Utama

- [x] Login mahasiswa dengan validasi form (NIM & password)
- [x] Daftar Mata Kuliah dengan FlatList + pencarian
- [x] Detail Mata Kuliah (deskripsi, jadwal, daftar materi) dengan navigasi Stack + param
- [x] Progress belajar tersimpan lokal (tandai selesai per mata kuliah)
- [x] Upload foto tugas via expo-image-picker (dengan handle permission)
- [x] Data persisten dengan AsyncStorage (session + progress)
- [x] Bottom Tab Navigation (Beranda, Matkul, Progres, Profil)

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | React Native + Expo |
| Navigation | React Navigation v6 (Native Stack + Bottom Tab) |
| Storage | @react-native-async-storage/async-storage |
| Device | expo-image-picker |
| Build | EAS Build (Expo Application Services) |

---

## 🚀 Cara Menjalankan

```bash
git clone https://github.com/username/nama-repo.git
cd nama-repo
npm install
npx expo start
```
Scan QR Code dengan Expo Go di HP.

---

## 📦 Download APK

[Download APK terbaru](https://expo.dev/accounts/viasmnjkt/projects/elearning-kampus-uas/builds/8191068c-a2d4-4a9b-9381-99a6f848f259)

---

## 🌐 Expo Snack

[Buka di Expo Snack](https://snack.expo.dev/@viasmnjkt/a890d4)

---

## 👤 Developer

**[viansimanjuntak]** | [243303621201] | [PAGIA]
Universitas Prima Indonesia — Prodi Sistem Informasi
Mata Kuliah: Pemrograman Mobile (TI-MOBILE-01)

---

## 📝 Catatan Pengerjaan

Struktur awal, navigasi, dan komponen dasar project ini disiapkan sebagai starter/referensi
sebelum ujian, mengikuti seluruh requirement teknis wajib pada soal UAS (useState + conditional
rendering, React Navigation Stack+Tab, FlatList, AsyncStorage CRUD, form+validasi, device feature,
useEffect+loading, EAS Build). Sebelum submit, pastikan kamu benar-benar memahami tiap file,
menyesuaikan data/tampilan sesuai gaya kamu sendiri, dan mengisi bagian Developer + Screenshots
di atas — karena deklarasi UAS mengharuskan kode yang disubmit adalah hasil kerja kamu sendiri.
"# tugas6" 
"# E-learning-kampus" 
