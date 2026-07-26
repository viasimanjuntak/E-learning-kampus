// src/screens/DetailScreen.js
// Memenuhi: navigasi param antar screen, device feature (expo-image-picker)
// dengan permission handling, useEffect + loading, AsyncStorage update.

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchMatkulById } from '../services/api';
import { getAllProgress, updateProgress } from '../services/storage';

export default function DetailScreen({ route }) {
  const { matkulId } = route.params;

  const [matkul, setMatkul] = useState(null);
  const [selesai, setSelesai] = useState(false);
  const [fotoTugas, setFotoTugas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [data, progress] = await Promise.all([fetchMatkulById(matkulId), getAllProgress()]);
      setMatkul(data);
      setSelesai(!!progress[matkulId]?.selesai);
      setFotoTugas(progress[matkulId]?.fotoTugas ?? null);
      setLoading(false);
    })();
  }, [matkulId]);

  async function handleToggleSelesai() {
    const next = !selesai;
    setSelesai(next);
    await updateProgress(matkulId, { selesai: next, terakhirDibuka: new Date().toISOString() });
  }

  async function handlePilihFoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      setPermissionDenied(true);
      Alert.alert(
        'Izin ditolak',
        'Aplikasi butuh akses galeri untuk upload foto tugas. Aktifkan izin di pengaturan HP.'
      );
      return;
    }

    setPermissionDenied(false);

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.6,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setFotoTugas(uri);
      await updateProgress(matkulId, { fotoTugas: uri });
    }
  }

  if (loading) {
    return <LoadingSpinner label="Memuat detail mata kuliah..." />;
  }

  if (!matkul) {
    return (
      <View style={styles.center}>
        <Text>Mata kuliah tidak ditemukan.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.nama}>{matkul.nama}</Text>
      <Text style={styles.meta}>{matkul.dosen} · {matkul.sks} SKS</Text>
      <Text style={styles.jadwal}>🕒 {matkul.jadwal}</Text>

      <Text style={styles.sectionTitle}>Deskripsi</Text>
      <Text style={styles.deskripsi}>{matkul.deskripsi}</Text>

      <Text style={styles.sectionTitle}>Materi</Text>
      {matkul.materi.map((m, i) => (
        <Text key={i} style={styles.materiItem}>• {m}</Text>
      ))}

      <Text style={styles.sectionTitle}>Upload Foto Tugas</Text>
      {fotoTugas ? (
        <Image source={{ uri: fotoTugas }} style={styles.foto} />
      ) : (
        <Text style={styles.noFoto}>Belum ada foto tugas diupload.</Text>
      )}
      {permissionDenied && (
        <Text style={styles.errorText}>Izin galeri ditolak — upload tidak bisa dilakukan.</Text>
      )}
      <TouchableOpacity style={styles.secondaryButton} onPress={handlePilihFoto}>
        <Text style={styles.secondaryButtonText}>📷 {fotoTugas ? 'Ganti Foto' : 'Pilih Foto Tugas'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, selesai && styles.buttonDone]}
        onPress={handleToggleSelesai}
      >
        <Text style={styles.buttonText}>{selesai ? '✓ Ditandai Selesai' : 'Tandai Selesai'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  nama: { fontSize: 20, fontWeight: '800', color: colors.textDark },
  meta: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  jadwal: { fontSize: 13, color: colors.primaryLight, marginTop: 2, marginBottom: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textDark, marginTop: 16, marginBottom: 6 },
  deskripsi: { fontSize: 13, lineHeight: 20, color: colors.textDark },
  materiItem: { fontSize: 13, color: colors.textDark, marginBottom: 4 },
  foto: { width: '100%', height: 180, borderRadius: 10, marginTop: 6 },
  noFoto: { fontSize: 12, color: colors.textMuted, fontStyle: 'italic' },
  errorText: { fontSize: 12, color: colors.danger, marginTop: 6 },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryButtonText: { color: colors.primary, fontWeight: '600', fontSize: 13 },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  buttonDone: { backgroundColor: colors.success },
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 14 },
});
