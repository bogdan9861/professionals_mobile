import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CatalogItem from '../components/CatalogItem';
import NavigationMenu from '../components/NavigationMenu';

const CATEGORIES = [
  {
    id: 1,
    imageUrl:
      'https://c.dns-shop.ru/thumb/st1/fit_width/120/120/759310c70ba2c697b93fe27f866b1323/2175345ce82b339090447d1ba41f7396d68e8ebc694caecb79f7544b0b372b19.png',
    title: 'Бытовая техника',
  },
  {
    id: 2,
    imageUrl:
      'https://c.dns-shop.ru/thumb/st1/fit_width/120/120/7d943252e7daa7c8a37e770b9e655045/a5bfd608589b06c177dc9e3ff35f8c4761ba8df3818648f48d386b09ae5cd7ba.png',
    title: 'Комплектующие для ПК',
  },
  {
    id: 3,
    imageUrl:
      'https://c.dns-shop.ru/thumb/st4/fit_width/120/120/4b44b350da6d736bca8a98a8d27c76f4/a233ea8a2c9ad8bcd719e885cd9b5474338ae756a1b1fc492310f9c1d4607038.png',
    title: 'ПК, ноутбуки, периферия',
  },
  {
    id: 4,
    imageUrl:
      'https://c.dns-shop.ru/thumb/st1/fit_width/120/120/1a224e4ae36f9cd876036c1e503fbe8e/af5fd680fad27c05863156fdf3a7c3de8f00f5fa1e2eb59be445bc6ea9c54f6e.png',
    title: 'Умный дом',
  },
  {
    id: 5,
    imageUrl:
      'https://c.dns-shop.ru/thumb/st1/fit/220/150/a726b42f9139de6a4072e1ab58b0b825/901850929fd8784053488355b6bbff835da04c44e9f3702d264525e7685146c3.jpg',
    title: 'Офисная мебель',
  },
];

const Catalog = () => {
  return (
    <View style={{ height: '100%' }}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Каталог</Text>

        <View style={styles.list}>
          {CATEGORIES?.map(category => (
            <CatalogItem category={category} />
          ))}
        </View>
      </SafeAreaView>
      <NavigationMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 25,
  },

  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 13,
    justifyContent: 'center',
  },
});

export default Catalog;
