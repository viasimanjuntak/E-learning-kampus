// src/components/ItemCard.js
import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors';

export default function ItemCard({ matkul, selesai, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.rowTop}>
        <Text style={styles.nama}>{matkul.nama}</Text>
        <View style={[styles.badge, selesai ? styles.badgeDone : styles.badgeTodo]}>
          <Text style={styles.badgeText}>{selesai ? 'Selesai' : `${matkul.sks} SKS`}</Text>
        </View>
      </View>
      <Text style={styles.dosen}>{matkul.dosen}</Text>
      <Text style={styles.jadwal}>🕒 {matkul.jadwal}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nama: { fontSize: 15, fontWeight: '700', color: colors.textDark, flexShrink: 1 },
  dosen: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  jadwal: { fontSize: 12, color: colors.primaryLight, marginTop: 6 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  badgeTodo: { backgroundColor: '#EFF0FA' },
  badgeDone: { backgroundColor: '#E4F5EC' },
  badgeText: { fontSize: 11, fontWeight: '600', color: colors.primary },
});
