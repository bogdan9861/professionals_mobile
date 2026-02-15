import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Empty from '../components/Empty';
import EmptyFavorite from '../assets/icons/EmptyFavorite';
import NavigationMenu from '../components/NavigationMenu';
import ProductSlideItem from '../components/ProductSlideItem';
import TrashIcon from '../assets/icons/TrashIcon';

const PRODUCTS = [
  {
    id: 'cmljd538q0000rb78ovk7uquu',
    title: '5472331 27" Монитор Xiaomi G27Qi черный',
    description:
      '27" Монитор Xiaomi G27Qi черный [2560x1440@180 Гц, IPS, LED, 1 мс, 1000:1, 300 Кд/м², 178°/178°, DisplayPort 1.4 x2, HDMI 2.0 x2, AMD FreeSync]',
    oldPrice: 21000,
    price: 18499,
    createdAt: '2026-02-12T11:16:09.002Z',
    createdById: 'cmljcusqo0000rbqrcnk583y4',
    categoryId: 3,
    reviews: [
      {
        id: 'cmlnvpef00001rb3tvtc0pw1i',
        rating: 4,
        description: 'review comment',
        createdAt: '2026-02-15T15:06:54.394Z',
        userId: 'cmljcusqo0000rbqrcnk583y4',
        productId: 'cmljd538q0000rb78ovk7uquu',
        salesId: null,
      },
    ],
    Category: {
      id: 3,
      imageUrl:
        'https://c.dns-shop.ru/thumb/st4/fit_width/120/120/4b44b350da6d736bca8a98a8d27c76f4/a233ea8a2c9ad8bcd719e885cd9b5474338ae756a1b1fc492310f9c1d4607038.png',
      title: 'ПК, ноутбуки, периферия',
    },
    productImages: [
      {
        id: 'cmljd55r20002rb7801kf0ztv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/7e5919395f439ea2eacdf7c21d4e2c10/dbd1df529ac97341a36220b9da5a4f4d094a1822da26665e2ecefa521e31744e.png',
        productId: 'cmljd538q0000rb78ovk7uquu',
      },
      {
        id: 'cmljd55r31232rb7801kf0ztv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/5f826c4adef5420b6ec871ba8815d134/b3e4dbaabc1a78fca68a28db4abc40f87945c082acba8b89c8f95d6b16814e6c.jpg',
        productId: 'cmljd538q0000rb78ovk7uquu',
      },
    ],
    averageRating: 4,
    reviewsCount: 1,
  },
  {
    id: 'cmljd538q0000rb78ovk7uquu',
    title: '5472331 27" Монитор Xiaomi G27Qi черный',
    description:
      '27" Монитор Xiaomi G27Qi черный [2560x1440@180 Гц, IPS, LED, 1 мс, 1000:1, 300 Кд/м², 178°/178°, DisplayPort 1.4 x2, HDMI 2.0 x2, AMD FreeSync]',
    oldPrice: 20000,
    price: 18499,
    createdAt: '2026-02-12T11:16:09.002Z',
    createdById: 'cmljcusqo0000rbqrcnk583y4',
    categoryId: 3,
    reviews: [
      {
        id: 'cmlnvpef00001rb3tvtc0pw1i',
        rating: 4,
        description: 'review comment',
        createdAt: '2026-02-15T15:06:54.394Z',
        userId: 'cmljcusqo0000rbqrcnk583y4',
        productId: 'cmljd538q0000rb78ovk7uquu',
        salesId: null,
      },
    ],
    Category: {
      id: 3,
      imageUrl:
        'https://c.dns-shop.ru/thumb/st4/fit_width/120/120/4b44b350da6d736bca8a98a8d27c76f4/a233ea8a2c9ad8bcd719e885cd9b5474338ae756a1b1fc492310f9c1d4607038.png',
      title: 'ПК, ноутбуки, периферия',
    },
    productImages: [
      {
        id: 'cmljd55r20002rb7801kf0ztv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/7e5919395f439ea2eacdf7c21d4e2c10/dbd1df529ac97341a36220b9da5a4f4d094a1822da26665e2ecefa521e31744e.png',
        productId: 'cmljd538q0000rb78ovk7uquu',
      },
      {
        id: 'cmljd55r31232rb7801kf0ztv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/5f826c4adef5420b6ec871ba8815d134/b3e4dbaabc1a78fca68a28db4abc40f87945c082acba8b89c8f95d6b16814e6c.jpg',
        productId: 'cmljd538q0000rb78ovk7uquu',
      },
    ],
    averageRating: 4,
    reviewsCount: 1,
  },
];

const Favorites = () => {
  const [favorites, setFavorites] = useState(PRODUCTS);

  const buttons = [
    {
      icon: <TrashIcon stroke={'#fff'} />,
      label: 'Удалить',
      color: '#EF5934',
      cb: () => {},
    },
  ];

  return (
    <View style={{ height: '100%' }}>
      <SafeAreaView>
        <View style={styles.container}>
          {favorites.length > 0 ? (
            <View>
              <Text style={styles.title}>Отложенные</Text>
              <View>
                {favorites.map(favorite => (
                  <ProductSlideItem
                    product={favorite}
                    isFavorites={true}
                    buttons={buttons}
                  />
                ))}
              </View>
            </View>
          ) : (
            <Empty
              icon={<EmptyFavorite />}
              title={'В отложенных пусто'}
              text={'Добавьте сюда товары, чтобы не забыть купить потом'}
            />
          )}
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
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
});

export default Favorites;
