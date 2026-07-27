// src/navigation/AppNavigator.js
// Struktur: RootStack (cek session) -> Login ATAU MainTabs
// MainTabs (Bottom Tab): Beranda, Matkul (nested Stack), Progres, Profil
// MatkulStack (Stack di dalam tab Matkul): MatkulList -> DetailMatkul (kirim param matkulId)

import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import { getSession } from '../services/storage';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import MatkulListScreen from '../screens/MatkullistScreen';
import DetailScreen from '../screens/DetailScreen';
import ProgressScreen from '../screens/ProgressScreens';
import ProfileScreen from '../screens/ProfileScreen';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const MatkulStack = createNativeStackNavigator();

function MatkulStackNavigator() {
  return (
    <MatkulStack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.primary }, headerTintColor: colors.white }}>
      <MatkulStack.Screen name="MatkulList" component={MatkulListScreen} options={{ title: 'Mata Kuliah' }} />
      <MatkulStack.Screen name="DetailMatkul" component={DetailScreen} options={{ title: 'Detail Mata Kuliah' }} />
    </MatkulStack.Navigator>
  );
}

const ICONS = { Beranda: '🏠', Matkul: '📚', Progres: '📈', Profil: '👤' };

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: () => <Text style={{ fontSize: 18 }}>{ICONS[route.name]}</Text>,
        headerShown: route.name !== 'Matkul', // MatkulStack sudah punya header sendiri
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Matkul" component={MatkulStackNavigator} />
      <Tab.Screen name="Progres" component={ProgressScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Login');

  useEffect(() => {
    (async () => {
      const session = await getSession();
      setInitialRoute(session ? 'MainTabs' : 'Login');
      setCheckingSession(false);
    })();
  }, []);

  if (checkingSession) {
    return <LoadingSpinner label="Menyiapkan aplikasi..." />;
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Login" component={LoginScreen} />
        <RootStack.Screen name="MainTabs" component={MainTabs} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
