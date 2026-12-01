import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const SERVICES = [
  { id: 1, name: 'Go-Ride', emoji: '🏍️' },
  { id: 2, name: 'Go-Food', emoji: '🍕' },
  { id: 3, name: 'Go-Send', emoji: '📦' },
  { id: 4, name: 'Go-Play', emoji: '🎮' },
];

export default function ServiceGrid({ isLandscape }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Layanan Populer</Text>
      <View style={styles.serviceGrid}>
        {SERVICES.map((service) => (
          <Pressable
            key={service.id}
            style={[
              styles.serviceCard,
              isLandscape ? styles.serviceCardLandscape : styles.serviceCardPortrait,
            ]}
          >
            <Text style={styles.serviceEmoji}>{service.emoji}</Text>
            <Text style={styles.serviceName}>{service.name}</Text>
          </Pressable>
        ))}
      </View>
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
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    minHeight: 96,
    elevation: 2,
  },
  serviceCardPortrait: {
    width: '48%',
  },
  serviceCardLandscape: {
    width: '23.5%',
  },
  serviceEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
});