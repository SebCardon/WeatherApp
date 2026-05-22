import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function WeatherCard({ data }) {
  if (!data) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{data.name}, {data.sys.country}</Text>
      <Image
        source={{ uri: iconUrl }}
        style={styles.icon}
      />
      <Text style={styles.temp}>{Math.round(data.main.temp)}°C</Text>
      <Text style={styles.desc}>{data.weather[0].description}</Text>
      <View style={styles.details}>
        <Text style={styles.detail}>Humedad: {data.main.humidity}%</Text>
        <Text style={styles.detail}>Viento: {data.wind.speed} m/s</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E3A5F',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
  },
  city: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  icon: { width: 80, height: 80 },
  temp: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  desc: { color: '#CBD5E1', fontSize: 16, textTransform: 'capitalize' },
  details: { flexDirection: 'row', gap: 20, marginTop: 12 },
  detail: { color: '#93C5FD', fontSize: 14 },
});
