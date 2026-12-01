import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const MERCHANTS = [
  { id: 1, name: 'Cafe Roti', emoji: '☕', rating: '4.8', distance: '0.6 km' },
  { id: 2, name: 'Nasi Goreng', emoji: '🍗', rating: '4.7', distance: '1.1 km' },
  { id: 3, name: 'Soto Ayam', emoji: '🍲', rating: '4.9', distance: '1.4 km' },
  { id: 4, name: 'Bakso Enak', emoji: '🍝', rating: '4.6', distance: '2.0 km' },
];

export default function MerchantsSection() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Restoran Terdekat</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        {MERCHANTS.map((merchant) => (
          <View key={merchant.id} style={styles.merchantCard}>
            <Text style={styles.merchantEmoji}>{merchant.emoji}</Text>
            <Text style={styles.merchantName}>{merchant.name}</Text>
            <Text style={styles.merchantRating}>⭐ {merchant.rating}</Text>
            <Text style={styles.merchantDistance}>{merchant.distance}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },
  merchantCard: {
    width: 132,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    elevation: 2,
  },
  merchantEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  merchantName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
  merchantRating: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ff9f43',
    marginTop: 4,
  },
  merchantDistance: {
    fontSize: 12,
    color: '#333333',
    marginTop: 4,
  },
});