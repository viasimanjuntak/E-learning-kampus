// src/services/api.js
// Sumber data mata kuliah. Di sini pakai dummy data + delay buatan supaya
// loading state (ActivityIndicator) benar-benar terlihat saat demo/UAS.
// Kalau mau pakai API publik sungguhan, tinggal ganti isi fetchMatkul()
// dengan fetch(URL_API) — struktur pemanggilnya (useEffect di screen) tidak perlu berubah.

const DUMMY_MATKUL = [
  {
    id: 'MK001',
    nama: 'Pemrograman Mobile',
    dosen: 'Dr. Ir. Siti Amelia, M.Kom',
    sks: 3,
    jadwal: 'Senin, 08:00 - 10:30',
    deskripsi:
      'Mata kuliah ini membahas pengembangan aplikasi mobile lintas platform menggunakan React Native dan Expo, mencakup navigasi, penyimpanan lokal, dan integrasi fitur perangkat.',
    materi: [
      'Pengenalan React Native & Expo',
      'State, Props, dan Component Lifecycle',
      'React Navigation (Stack & Tab)',
      'AsyncStorage dan Penyimpanan Lokal',
      'Integrasi Kamera & Lokasi',
    ],
  },
  {
    id: 'MK002',
    nama: 'Basis Data Lanjut',
    dosen: 'Rahmat Hidayat, S.Kom., M.T.',
    sks: 3,
    jadwal: 'Selasa, 10:30 - 13:00',
    deskripsi:
      'Membahas perancangan basis data tingkat lanjut, normalisasi, indexing, dan optimasi query untuk aplikasi skala besar.',
    materi: ['Normalisasi Lanjutan', 'Indexing & Query Optimization', 'Transaksi & Concurrency', 'NoSQL vs SQL'],
  },
  {
    id: 'MK003',
    nama: 'Kecerdasan Buatan',
    dosen: 'Prof. Dr. Bambang Wijaya',
    sks: 3,
    jadwal: 'Rabu, 13:00 - 15:30',
    deskripsi:
      'Pengantar konsep kecerdasan buatan, algoritma pencarian, machine learning dasar, dan penerapannya pada masalah nyata.',
    materi: ['Algoritma Pencarian', 'Machine Learning Dasar', 'Neural Network Pengantar', 'Studi Kasus AI'],
  },
  {
    id: 'MK004',
    nama: 'Etika Profesi TI',
    dosen: 'Dra. Yuliana Putri, M.M.',
    sks: 2,
    jadwal: 'Kamis, 08:00 - 09:40',
    deskripsi:
      'Membahas etika, hukum, dan tanggung jawab profesional dalam industri teknologi informasi di Indonesia.',
    materi: ['Kode Etik Profesi TI', 'UU ITE', 'Studi Kasus Pelanggaran Etika', 'Sertifikasi Profesi'],
  },
];

export function fetchMatkul() {
  // simulasi network delay 900ms
  return new Promise((resolve) => {
    setTimeout(() => resolve(DUMMY_MATKUL), 900);
  });
}

export function fetchMatkulById(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(DUMMY_MATKUL.find((m) => m.id === id) || null), 400);
  });
}
