import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getData } from '../store/index';
import { useNavigation, useRoute } from '@react-navigation/native';
import { enums } from '../constants';
import SalesBanner from '../components/SalesBanner';
import SearchIcon from '../assets/icons/SearchIcon';
import ProductCard from '../components/ProductCard';
import NavigationMenu from '../components/NavigationMenu';

const PRODUCTS = [
  {
    id: 'cmljd538q0000rb78ovk7uquu',
    title: '5472331 27" Монитор Xiaomi G27Qi черный',
    description:
      '27" Монитор Xiaomi G27Qi черный [2560x1440@180 Гц, IPS, LED, 1 мс, 1000:1, 300 Кд/м², 178°/178°, DisplayPort 1.4 x2, HDMI 2.0 x2, AMD FreeSync]',
    oldPrice: null,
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
    id: 'cmljfluqg0001t7eooo9vwoww',
    title: '7 IP-камера Xiaomi Smart Camera C300',
    description:
      ' IP-камера Xiaomi Smart Camera C300 [поворотная, 2304x1296, 20 кадр./сек, CMOS, 3 Мп, Wi-Fi, ночная съемка, датчик движения]',
    oldPrice: null,
    price: 3999,
    createdAt: '2026-02-12T12:25:10.360Z',
    createdById: 'cmljcusqo0000rbqrcnk583y4',
    categoryId: 4,
    reviews: [],
    Category: {
      id: 4,
      imageUrl:
        'https://c.dns-shop.ru/thumb/st1/fit_width/120/120/1a224e4ae36f9cd876036c1e503fbe8e/af5fd680fad27c05863156fdf3a7c3de8f00f5fa1e2eb59be445bc6ea9c54f6e.png',
      title: 'Умный дом',
    },
    productImages: [
      {
        id: 'cmljfmq7u0002t7eonbs3fmwd',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/cc682b316a857ad628cab21e0cf23538/71d697dbf0504e10c2b966d2f146e9b00edadf021c928109c0bb2bef9f0dd833.jpg',
        productId: 'cmljfluqg0001t7eooo9vwoww',
      },
      {
        id: 'cmljfnogy0003t7eoouatomki',
        url: 'https://c.dns-shop.ru/thumb/st4/fit/320/250/d0f7967b505297ceeec35905d3bedf37/43fd7d8e0cb43c2044a117926c6c3578bee32e4a9e00c3d616a5e4731b3022e4.jpg',
        productId: 'cmljfluqg0001t7eooo9vwoww',
      },
    ],
  },
  {
    id: 'cmljfqo550004t7eoae14hdaq',
    title: 'Процессор AMD Ryzen',
    description:
      'Процессор AMD Ryzen 7 7800X3D OEM [AM5, 8 x 4.2 ГГц, L2 - 8 МБ, L3 - 96 МБ, 2 х DDR5-5200 МГц, AMD Radeon Graphics, TDP 120 Вт]',
    oldPrice: null,
    price: 33490,
    createdAt: '2026-02-12T12:28:55.098Z',
    createdById: 'cmljcusqo0000rbqrcnk583y4',
    categoryId: 2,
    reviews: [
      {
        id: 'cmlnvrfu70003rb6tsfor1xx1',
        rating: 5,
        description: 'review comment',
        createdAt: '2026-02-15T15:08:29.551Z',
        userId: 'cmljcusqo0000rbqrcnk583y4',
        productId: 'cmljfqo550004t7eoae14hdaq',
        salesId: null,
      },
    ],
    Category: {
      id: 2,
      imageUrl:
        'https://c.dns-shop.ru/thumb/st1/fit_width/120/120/7d943252e7daa7c8a37e770b9e655045/a5bfd608589b06c177dc9e3ff35f8c4761ba8df3818648f48d386b09ae5cd7ba.png',
      title: 'Комплектующие для ПК',
    },
    productImages: [
      {
        id: 'cmljfr5vv0005t7eoxmqc8bxb',
        url: 'https://c.dns-shop.ru/thumb/st4/fit/320/250/485c10ea6caf02b1de142a925f3abb9c/a456db21c4184e22b75ccb0c07c70c520aacaa20efed5a50da6e0c6c3d17c2d7.jpg',
        productId: 'cmljfqo550004t7eoae14hdaq',
      },
      {
        id: 'cmljfrldt0006t7eoj0u0hmjn',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/d80b32969ff3a0354bf1b300e1071bf2/bd3a497cb35840248344918533d350ec63ab9c7dbeb375fcfe6378fce6f339df.jpg',
        productId: 'cmljfqo550004t7eoae14hdaq',
      },
    ],
    averageRating: 5,
    reviewsCount: 1,
  },
  {
    id: 'cmljg2i3m0008t7eo5s733za9',
    title: 'Компьютерное кресло Cougar Speeder Ergonomic',
    description:
      'Компьютерное кресло Cougar Speeder Ergonomic черный [сетка, до 120 кг, подголовник, подлокотники - 3D]',
    oldPrice: 30000,
    price: 23999,
    createdAt: '2026-02-12T12:38:07.138Z',
    createdById: 'cmljcusqo0000rbqrcnk583y4',
    categoryId: 5,
    reviews: [
      {
        id: 'cmlnvr4xn0001rb6tusq310f5',
        rating: 5,
        description: 'review comment',
        createdAt: '2026-02-15T15:08:15.419Z',
        userId: 'cmljcusqo0000rbqrcnk583y4',
        productId: 'cmljg2i3m0008t7eo5s733za9',
        salesId: null,
      },
      {
        id: 'cmlnvrqs80005rb6towxzmt4e',
        rating: 3,
        description: 'review comment',
        createdAt: '2026-02-15T15:08:43.736Z',
        userId: 'cmljcusqo0000rbqrcnk583y4',
        productId: 'cmljg2i3m0008t7eo5s733za9',
        salesId: null,
      },
    ],
    Category: {
      id: 5,
      imageUrl:
        'https://c.dns-shop.ru/thumb/st1/fit/220/150/a726b42f9139de6a4072e1ab58b0b825/901850929fd8784053488355b6bbff835da04c44e9f3702d264525e7685146c3.jpg',
      title: 'Офисная мебель',
    },
    productImages: [
      {
        id: 'cmljg8rp4000at7eo9b06nwsv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/d5c895e3b53aef06673a16fc86f7edb4/5d5ec87d7eee14859c79c5dbbd225a4d2e76061aba49d3a45c3054e73a2b39eb.jpg',
        productId: 'cmljg2i3m0008t7eo5s733za9',
      },
      {
        id: 'cmljg95v6000bt7eog9n315kv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/8924437d17b870e83ea0e20477aa5e9d/4dbd770b72f3cc09242ebb54c0b5307b9cb7c7be9934ce31006904dc1e397105.jpg',
        productId: 'cmljg2i3m0008t7eo5s733za9',
      },
    ],
    averageRating: 4,
    reviewsCount: 2,
  },
  {
    id: 'kjljd538q0000rb78ovk3ueuu',
    title: 'Электро чайник',
    description:
      'Электрочайник Polaris PWK 1712CGLD WIFI IQ черный [1.5 л, 2150 Вт, скрытый нагревательный элемент, фильтр, материал корпуса - стекло\\пластик]',
    oldPrice: 4000,
    price: 3799,
    createdAt: '2026-02-12T12:18:34.970Z',
    createdById: 'cmljcusqo0000rbqrcnk583y4',
    categoryId: 1,
    reviews: [],
    Category: {
      id: 1,
      imageUrl:
        'https://c.dns-shop.ru/thumb/st1/fit_width/120/120/759310c70ba2c697b93fe27f866b1323/2175345ce82b339090447d1ba41f7396d68e8ebc694caecb79f7544b0b372b19.png',
      title: 'Бытовая техника',
    },
    productImages: [
      {
        id: '324kfmsk3ifDF8901vlle123cv',
        url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/c1d4b14ef61c2849b87c09e37abdffad/62314c2245dd8730a54b8b9386e9cac40dc10aeec1302485a11df40bcfd41da6.jpg',
        productId: 'kjljd538q0000rb78ovk3ueuu',
      },
      {
        id: 'cmljffso70000t7eo4dhxdie9',
        url: 'https://c.dns-shop.ru/thumb/st4/fit/320/250/e0c3cbe16e4a6bd8845540cdc3e4cad6/fa606826413282d792971a84fb271c37454b149b01b3135f351dbb4ce89083bb.jpg',
        productId: 'kjljd538q0000rb78ovk3ueuu',
      },
    ],
  },
];

const Home = () => {
  const navigation = useNavigation();
  const { params } = useRoute();

  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    if (!search && !params?.CategoryId) return PRODUCTS;

    if (search && !params?.CategoryId) {
      return PRODUCTS.filter(p => p.title.includes(search));
    }

    if (!search && params?.CategoryId) {
      return PRODUCTS.filter(p => p?.categoryId === params?.CategoryId);
    }

    if (search && params?.CategoryId) {
      return PRODUCTS.filter(
        p => p?.categoryId === params?.CategoryId && p.title.includes(search),
      );
    }
  }, [search, PRODUCTS, params]);

  // useEffect(() => {
  //   (async () => {
  //     const token = await getData(enums.TOKEN);

  //     if (!token) {
  //       navigation.navigate('Login');
  //     }
  //   })();
  // }, []);

  return (
    <View style={{ paddingBottom: 75, height: '100%' }}>
      <SafeAreaView>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View>
            <SearchIcon style={styles.searchIcon} size={15} />
            <TextInput
              style={styles.search}
              placeholder="Поиск по названию..."
              onChangeText={setSearch}
            />
          </View>
          <SalesBanner />
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 16,
              marginTop: 27,
              justifyContent: 'center',
            }}
          >
            {filteredProducts.map(product => (
              <ProductCard product={product} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
      <NavigationMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    backgroundColor: '#fff',
    padding: 13,
    borderRadius: 9,
    marginBottom: 24,
  },

  container: {
    paddingHorizontal: 16,
  },

  searchIcon: {
    position: 'absolute',
    right: 20,
    top: 15,
    zIndex: 999,
  },
});

export default Home;
