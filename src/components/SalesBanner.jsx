import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import Banner from '../components/Banner';

const SALES = [
  {
    id: 'cmljg0m3m0007t7eogbe1pccd',
    productId: 'kjljd538q0000rb78ovk3ueuu',
    sale: '5%',
    userId: 'cmljcusqo0000rbqrcnk583y4',
    categoriesId: null,
    product: {
      id: 'kjljd538q0000rb78ovk3ueuu',
      title: 'Электро чайник',
      description:
        'Электрочайник Polaris PWK 1712CGLD WIFI IQ черный [1.5 л, 2150 Вт, скрытый нагревательный элемент, фильтр, материал корпуса - стекло\\пластик]',
      oldPrice: 4000,
      price: 3799,
      createdAt: '2026-02-12T12:18:34.970Z',
      createdById: 'cmljcusqo0000rbqrcnk583y4',
      categoryId: 1,
      productImages: [
        {
          url: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/ed697f132b2ae6617abea41ea409f4ff/82c2d43b630fc88f683bd089da354380cc6012ee2086ca208640025ac720b670.jpg',
        },
      ],
    },
  },
  {
    id: 'cmljg4r800009t7eo4bptxlrr',
    productId: 'cmljg2i3m0008t7eo5s733za9',
    sale: '10%',
    userId: 'cmljcusqo0000rbqrcnk583y4',
    categoriesId: null,
    product: {
      id: 'cmljg2i3m0008t7eo5s733za9',
      title: 'Компьютерное кресло Cougar Speeder Ergonomic',
      description:
        'Компьютерное кресло Cougar Speeder Ergonomic черный [сетка, до 120 кг, подголовник, подлокотники - 3D]',
      oldPrice: 30000,
      price: 23999,
      createdAt: '2026-02-12T12:38:07.138Z',
      createdById: 'cmljcusqo0000rbqrcnk583y4',
      categoryId: 5,
    },
  },
];

const SalesBanner = () => {
  const [contentOffset, setContentOffset] = useState(0);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  useEffect(() => {
    if (!contentOffset) return;

    setActiveTabIndex(Math.trunc(contentOffset.x / 370));
  }, [contentOffset]);

  return (
    <View>
      <ScrollView
        onScroll={e => setContentOffset(e.nativeEvent.contentOffset)}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={370}
      >
        {SALES?.map(sale => (
          <View style={{ width: 370 }}>
            <Banner sale={sale} />
          </View>
        ))}
      </ScrollView>
      <View style={styles.dots_wrapper}>
        <View style={styles.dots}>
          {Array.from(SALES).map((el, i) => (
            <View
              style={[styles.dot, activeTabIndex === i ? styles.activeDot : {}]}
            ></View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dots_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  dot: {
    width: 5,
    height: 5,
    borderWidth: 1,
    borderColor: '#606B76',
    borderRadius: 100,
  },

  activeDot: {
    backgroundColor: '#2D5ACD',
  },
});

export default SalesBanner;
