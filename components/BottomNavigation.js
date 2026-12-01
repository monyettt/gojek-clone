import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const NAV_ITEMS = [
  { id: 1, icon: '🏠', label: 'Home' },
  { id: 2, icon: '📊', label: 'Activity' },
  { id: 3, icon: '💬', label: 'Inbox' },
  { id: 4, icon: '👤', label: 'Account' },
];

export default function BottomNavigation() {
  return (
    <View style={styles.bottomNav}>
      {NAV_ITEMS.map((item) => (
        <Pressable key={item.id} style={styles.navItem}>
          <Text style={styles.navIcon}>{item.icon}</Text>
          <Text style={styles.navLabel}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#00b894',
    paddingVertical: 4,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#dddddd',
    elevation: 6,
  },
  navItem: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  navIcon: {
    fontSize: 22,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
});