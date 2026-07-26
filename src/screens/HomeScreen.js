// src/screens/HomeScreen.js (tab "Beranda")
// Memenuhi: useState (3 state berbeda), useEffect + loading, conditional rendering.

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import { getSession, getAllProgress } from '../services/storage';
import { fetchMatkul } from '../services/api';

export default function HomeScreen() {
  // 3 state berbeda: user, ringkasan progress, status loading
  const [user, setUser] = useState(null);
  const [ringkasan, setRingkasan] = useState({ totalMatkul: 0, selesai: 0 });
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    const [sessionUser, matkulList, progress] = await Promise.all([
      getSession(),
      fetchMatkul(),
      getAllProgress(),
    ]);
    const selesai = Object.values(progress).filter((p) => p?.selesai).length;
    setUser(sessionUser);
    setRingkasan({ totalMatkul: matkulList.length, selesai });
    setLoading(false);
  }, []);

  // dependency array kosong -> jalan sekali saat mount
  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  // refresh ringkasan tiap kali tab ini difokuskan lagi (misal habis update progress)
  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard])
  );

  if (loading) {
    return <LoadingSpinner label="Memuat dashboard..." />;
  }

  const persentase = ringkasan.totalMatkul
    ? Math.round((ringkasan.selesai / ringkasan.totalMatkul) * 100)
    : 0;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={false} onRefresh={loadDashboard} />}
    >
      <Text style={styles.greeting}>Halo, {user?.nama ?? 'Mahasiswa'} 👋</Text>
      <Text style={styles.sub}>Semangat belajar hari ini!</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{ringkasan.totalMatkul}</Text>
          <Text style={styles.statLabel}>Mata Kuliah</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{ringkasan.selesai}</Text>
          <Text style={styles.statLabel}>Selesai</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{persentase}%</Text>
          <Text style={styles.statLabel}>Progres</Text>
        </View>
      </View>

      {/* conditional rendering: tampilkan pesan berbeda tergantung progres */}
      {persentase === 0 ? (
        <Text style={styles.tip}>Belum ada mata kuliah yang ditandai selesai. Cek tab Matkul yuk!</Text>
      ) : persentase < 100 ? (
        <Text style={styles.tip}>Kamu sudah menyelesaikan {ringkasan.selesai} dari {ringkasan.totalMatkul} mata kuliah. Lanjutkan!</Text>
      ) : (
        <Text style={styles.tip}>🎉 Semua mata kuliah sudah kamu selesaikan!</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  greeting: { fontSize: 20, fontWeight: '800', color: colors.textDark },
  sub: { fontSize: 13, color: colors.textMuted, marginTop: 2, marginBottom: 20 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingVertical: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNumber: { fontSize: 20, fontWeight: '800', color: colors.primary },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 4 },
  tip: {
    backgroundColor: '#EFF0FA',
    color: colors.primary,
    padding: 14,
    borderRadius: 10,
    fontSize: 13,
    lineHeight: 19,
  },
});
