// src/screens/ProfileScreen.js (tab "Profil")
// Memenuhi: device feature kedua contoh pemakaian (foto profil), AsyncStorage clear (logout).

import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import { getSession, clearAllData } from '../services/storage';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [foto, setFoto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const session = await getSession();
      setUser(session);
      setLoading(false);
    })();
  }, []);

  async function handleGantiFoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Izin ditolak', 'Aktifkan izin galeri di pengaturan HP untuk mengganti foto profil.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.6 });
    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  }

  function handleLogout() {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          await clearAllData();
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        },
      },
    ]);
  }

  if (loading) {
    return <LoadingSpinner label="Memuat profil..." />;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleGantiFoto} style={styles.avatarWrap}>
        {foto ? (
          <Image source={{ uri: foto }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={{ fontSize: 28 }}>👤</Text>
          </View>
        )}
        <Text style={styles.gantiFotoText}>Ganti foto</Text>
      </TouchableOpacity>

      <Text style={styles.nama}>{user?.nama ?? '-'}</Text>
      <Text style={styles.nim}>NIM: {user?.nim ?? '-'}</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', paddingTop: 48 },
  avatarWrap: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  avatarPlaceholder: { backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  gantiFotoText: { fontSize: 12, color: colors.primary, marginTop: 8, fontWeight: '600' },
  nama: { fontSize: 17, fontWeight: '700', color: colors.textDark },
  nim: { fontSize: 13, color: colors.textMuted, marginTop: 2, marginBottom: 32 },
  logoutButton: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  logoutText: { color: colors.danger, fontWeight: '700', fontSize: 14 },
});
