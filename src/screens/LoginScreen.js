// src/screens/LoginScreen.js
// Memenuhi requirement "Form + Validasi": TextInput controlled,
// validasi field kosong + panjang minimal, pesan error jelas.

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import colors from '../constants/colors';
import { saveSession } from '../services/storage';

export default function LoginScreen({ navigation }) {
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const newErrors = {};

    if (!nama.trim()) {
      newErrors.nama = 'Nama wajib diisi.';
    }

    if (!nim.trim()) {
      newErrors.nim = 'NIM wajib diisi.';
    } else if (nim.trim().length < 5) {
      newErrors.nim = 'NIM minimal 5 karakter.';
    }

    if (!password) {
      newErrors.password = 'Password wajib diisi.';
    } else if (password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleLogin() {
    if (!validate()) return;

    setSubmitting(true);
    // Di project nyata, ini bisa diganti pemanggilan API login.
    const user = { nim: nim.trim(), nama: nama.trim() };
    await saveSession(user);
    setSubmitting(false);

    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.logo}>🎓</Text>
      <Text style={styles.title}>E-Learning Kampus</Text>
      <Text style={styles.subtitle}>Masuk dengan akun mahasiswa kamu</Text>

      <View style={styles.field}>
        <Text style={styles.labelText}>Nama</Text>
        <TextInput
          style={[styles.input, errors.nama && styles.inputError]}
          placeholder="Nama lengkap kamu"
          value={nama}
          onChangeText={(text) => {
            setNama(text);
            if (errors.nama) setErrors((e) => ({ ...e, nama: null }));
          }}
          autoCapitalize="words"
        />
        {!!errors.nama && <Text style={styles.errorText}>{errors.nama}</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.labelText}>NIM</Text>
        <TextInput
          style={[styles.input, errors.nim && styles.inputError]}
          placeholder="Contoh: 21110001"
          value={nim}
          onChangeText={(text) => {
            setNim(text);
            if (errors.nim) setErrors((e) => ({ ...e, nim: null }));
          }}
          keyboardType="number-pad"
          autoCapitalize="none"
        />
        {!!errors.nim && <Text style={styles.errorText}>{errors.nim}</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.labelText}>Password</Text>
        <TextInput
          style={[styles.input, errors.password && styles.inputError]}
          placeholder="Minimal 6 karakter"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (errors.password) setErrors((e) => ({ ...e, password: null }));
          }}
          secureTextEntry
        />
        {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.buttonText}>Masuk</Text>
        )}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, justifyContent: 'center' },
  logo: { fontSize: 48, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: colors.textDark, textAlign: 'center' },
  subtitle: { fontSize: 13, color: colors.textMuted, textAlign: 'center', marginTop: 4, marginBottom: 28 },
  field: { marginBottom: 16 },
  labelText: { fontSize: 13, fontWeight: '600', color: colors.textDark, marginBottom: 6 },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.textDark,
  },
  inputError: { borderColor: colors.danger },
  errorText: { color: colors.danger, fontSize: 12, marginTop: 4 },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 15 },
});
