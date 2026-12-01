import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import Header from './components/Header';
import ServiceGrid from './components/ServiceGrid';
import PromoBanner from './components/PromoBanner';
import MerchantsSection from './components/MerchantsSection';
import BottomNavigation from './components/BottomNavigation';

export default function App() {
  const { width } = useWindowDimensions();
  const isLandscape = width > 550;

  return (
    <View style={styles.container}>
      <Header userName="Raymond" location="Jakarta Pusat" />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <ServiceGrid isLandscape={isLandscape} />
        <PromoBanner />
        <MerchantsSection />
      </ScrollView>

      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 96,
  },
});