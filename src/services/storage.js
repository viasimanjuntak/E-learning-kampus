// src/services/storage.js
// Wrapper AsyncStorage — memenuhi requirement "AsyncStorage CRUD, min. 2 jenis data".
// Jenis data #1: SESSION (data login user)
// Jenis data #2: PROGRESS (progress belajar per mata kuliah)

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  SESSION: '@elearning:session',
  PROGRESS: '@elearning:progress',
};

// ---------- SESSION (user login) ----------
export async function saveSession(user) {
  try {
    await AsyncStorage.setItem(KEYS.SESSION, JSON.stringify(user));
    return true;
  } catch (e) {
    console.log('Gagal simpan session', e);
    return false;
  }
}

export async function getSession() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.log('Gagal ambil session', e);
    return null;
  }
}

export async function clearSession() {
  try {
    await AsyncStorage.removeItem(KEYS.SESSION);
    return true;
  } catch (e) {
    return false;
  }
}

// ---------- PROGRESS (progress belajar) ----------
// Bentuk data: { [matkulId]: { selesai: boolean, terakhirDibuka: string, fotoTugas: string|null } }
export async function getAllProgress() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.PROGRESS);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.log('Gagal ambil progress', e);
    return {};
  }
}

export async function updateProgress(matkulId, partialData) {
  try {
    const all = await getAllProgress();
    all[matkulId] = { ...all[matkulId], ...partialData };
    await AsyncStorage.setItem(KEYS.PROGRESS, JSON.stringify(all));
    return all;
  } catch (e) {
    console.log('Gagal update progress', e);
    return null;
  }
}

export async function clearAllData() {
  try {
    await AsyncStorage.multiRemove([KEYS.SESSION, KEYS.PROGRESS]);
    return true;
  } catch (e) {
    return false;
  }
}
