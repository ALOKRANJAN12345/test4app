import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function PhoneShopScreen() {
  const brands = ['Apple', 'Huawei', 'Samsung', 'Nokia', 'Devi'];
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.time}>17:10</Text>
        <View style={styles.statusIcons}>
          <Text style={styles.icon}>📶</Text>
          <Text style={styles.icon}>🔋</Text>
        </View>
      </View>
      
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#6B7280"
        />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>
      
      {/* Back Button and Title */}
      <View style={styles.titleBar}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Phones</Text>
        <View style={{ width: 30 }} />
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Brands Section */}
        <Text style={styles.sectionTitle}>Brands</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.brandsScroll}>
          {brands.map((brand, index) => (
            <View key={index} style={styles.brandItem}>
              <View style={styles.brandCircle} />
              <Text style={styles.brandText}>{brand}</Text>
            </View>
          ))}
        </ScrollView>
        
        {/* Product Grid */}
        <View style={styles.productGrid}>
          {[1, 2, 3, 4].map((item) => (
            <View key={item} style={styles.productCard} />
          ))}
        </View>
        
        {/* Others Buy Section */}
        <Text style={styles.sectionTitle}>Others buy</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.othersScroll}>
          {[1, 2, 3, 4].map((item) => (
            <View key={item} style={styles.otherCard} />
          ))}
        </ScrollView>
        
        {/* More Others Buy */}
        <View style={styles.moreGrid}>
          {[1, 2].map((item) => (
            <View key={item} style={styles.moreCard} />
          ))}
        </View>
      </ScrollView>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconInactive}>🛒</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconInactive}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  time: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 5,
  },
  icon: {
    fontSize: 12,
  },
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    color: '#fff',
    fontSize: 14,
  },
  searchIcon: {
    position: 'absolute',
    right: 15,
    top: 12,
    fontSize: 18,
  },
  titleBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    width: 30,
  },
  backIcon: {
    color: '#fff',
    fontSize: 24,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 20,
    marginBottom: 15,
  },
  brandsScroll: {
    marginBottom: 20,
  },
  brandItem: {
    alignItems: 'center',
    marginLeft: 20,
  },
  brandCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#334155',
    marginBottom: 8,
  },
  brandText: {
    color: '#fff',
    fontSize: 12,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  productCard: {
    width: '48%',
    height: 220,
    backgroundColor: '#1E3A5F',
    borderRadius: 12,
    marginBottom: 15,
  },
  othersScroll: {
    marginBottom: 20,
  },
  otherCard: {
    width: 120,
    height: 120,
    backgroundColor: '#1E3A5F',
    borderRadius: 12,
    marginLeft: 20,
  },
  moreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  moreCard: {
    width: '48%',
    height: 200,
    backgroundColor: '#1E3A5F',
    borderRadius: 12,
    marginBottom: 15,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 15,
    paddingBottom: 25,
  },
  navItem: {
    padding: 10,
  },
  navIcon: {
    fontSize: 24,
  },
  navIconInactive: {
    fontSize: 24,
    opacity: 0.5,
  },
});