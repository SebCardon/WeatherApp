import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet, ScrollView,
  Platform, useWindowDimensions
} from 'react-native';
import axios from 'axios';
import { StatusBar } from 'expo-status-bar';
import WeatherCard from './components/WeatherCard';
import { API_KEY, BASE_URL } from './config';

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === 'web';
  const isWide = width > 600;

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );
      setWeather(res.data);
    } catch (e) {
      setError('Ciudad no encontrada. Verificar el nombre e intentar de nuevo.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        isWeb && isWide && styles.contentWeb
      ]}
    >
      <StatusBar style='light' />
      <Text style={[styles.title, isWeb && isWide && styles.titleWeb]}>
        {isWeb ? '🌐 WeatherApp Web' : '📱 WeatherApp'}
      </Text>
      <Text style={styles.subtitle}>Consulta el clima en tiempo real</Text>
      <View style={[styles.searchRow, isWeb && isWide && styles.searchRowWeb]}>
        <TextInput
          style={[styles.input, isWeb && isWide && styles.inputWeb]}
          placeholder='Ingresa una ciudad...'
          placeholderTextColor='#94A3B8'
          value={city}
          onChangeText={setCity}
          onSubmitEditing={fetchWeather}
        />
        <TouchableOpacity style={styles.button} onPress={fetchWeather}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>
      {loading && <ActivityIndicator size='large' color='#2563EB' style={{ marginTop: 20 }} />}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <WeatherCard data={weather} />
      {isWeb && (
        <Text style={styles.platformNote}>
          Versión Web — diseño adaptado para pantalla grande
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 20, paddingTop: 60 },
  contentWeb: { maxWidth: 600, alignSelf: 'center', width: '100%', paddingTop: 40 },
  title: { color: '#F1F5F9', fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  titleWeb: { fontSize: 36 },
  subtitle: { color: '#94A3B8', textAlign: 'center', marginBottom: 24, marginTop: 6 },
  searchRow: { flexDirection: 'column', gap: 10 },
  searchRowWeb: { flexDirection: 'row', gap: 12 },
  input: {
    backgroundColor: '#1E293B', color: '#F1F5F9', borderRadius: 12,
    padding: 14, fontSize: 16, flex: 1,
  },
  inputWeb: { flex: 1 },
  button: { backgroundColor: '#2563EB', borderRadius: 12, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  error: { color: '#F87171', textAlign: 'center', marginTop: 16 },
  platformNote: { color: '#475569', textAlign: 'center', marginTop: 24, fontSize: 12 },
});
