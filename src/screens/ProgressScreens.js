// src/screens/ProgressScreen.js (tab "Progres")
// Memenuhi: FlatList + keyExtractor + empty state, useFocusEffect (data selalu fresh).

import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getAllProgress } from '../services/storage';
import { fetchMatkul } from '../services/api';

export default function ProgressScreen() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        setLoading(true);
        const [matkulList, progress] = await Promise.all([fetchMatkul(), getAllProgress()]);
        const selesaiList = matkulList
          .filter((m) => progress[m.id]?.selesai)
          .map((m) => ({ ...m, terakhirDibuka: progress[m.id]?.terakhirDibuka }));
        if (active) {
          setItems(selesaiList);
          setLoading(false);
        }
      })();
      return () => {
        active = false;
      };
    }, [])
  );

  if (loading) {
    return <LoadingSpinner label="Memuat progres..." />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={items.length === 0 ? styles.emptyContainer : { paddingVertical: 8 }}
        ListEmptyComponent={
          <EmptyState
            icon="📊"
            title="Belum ada progres"
            subtitle="Tandai mata kuliah sebagai 'Selesai' di halaman detail untuk melihatnya di sini."
          />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.nama}</Text>
            <Text style={styles.tanggal}>
              Selesai pada: {item.terakhirDibuka ? new Date(item.terakhirDibuka).toLocaleDateString('id-ID') : '-'}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  emptyContainer: { flexGrow: 1 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  nama: { fontSize: 14, fontWeight: '700', color: colors.textDark },
  tanggal: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
});
