import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const PROMOS = [
  { id: 1, title: 'Diskon 50% Pengguna Baru', emoji: '🎉' },
  { id: 2, title: 'Free Ongkir Sepuasnya', emoji: '🚚' },
  { id: 3, title: 'Cashback Hingga 30%', emoji: '💰' },
];

export default function PromoBanner() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Promo Spesial</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {PROMOS.map((promo) => (
          <View key={promo.id} style={styles.promoBanner}>
            <Text style={styles.promoEmoji}>{promo.emoji}</Text>
            <View style={styles.promoOverlay}>
              <Text style={styles.promoText}>{promo.title}</Text>
            </View>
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
  promoBanner: {
    width: 250,
    minHeight: 120,
    backgroundColor: '#667eea',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    justifyContent: 'space-between',
    elevation: 2,
  },
  promoEmoji: {
    fontSize: 36,
  },
  promoOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  promoText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
});