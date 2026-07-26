// src/screens/MatkulListScreen.js (tab "Matkul" -> daftar mata kuliah)
// Memenuhi: FlatList wajib keyExtractor + empty component, useEffect data loading.

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ItemCard from '../components/ItemCard';
import { fetchMatkul } from '../services/api';
import { getAllProgress } from '../services/storage';

export default function MatkulListScreen({ navigation }) {
  const [matkulList, setMatkulList] = useState([]);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    const [data, prog] = await Promise.all([fetchMatkul(), getAllProgress()]);
    setMatkulList(data);
    setProgress(prog);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filtered = matkulList.filter((m) =>
    m.nama.toLowerCase().includes(query.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner label="Memuat daftar mata kuliah..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari mata kuliah..."
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={filtered.length === 0 ? styles.emptyContainer : { paddingVertical: 8 }}
        ListEmptyComponent={
          <EmptyState
            icon="🔍"
            title="Mata kuliah tidak ditemukan"
            subtitle="Coba kata kunci lain, atau hapus filter pencarian."
          />
        }
        renderItem={({ item }) => (
          <ItemCard
            matkul={item}
            selesai={!!progress[item.id]?.selesai}
            onPress={() => navigation.navigate('DetailMatkul', { matkulId: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchWrap: { padding: 16, paddingBottom: 4 },
  searchInput: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
  },
  emptyContainer: { flexGrow: 1 },
});
