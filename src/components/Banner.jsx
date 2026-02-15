import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import React, { useState } from 'react';
import { groupZeros } from '../utils/groupZeros';

const Banner = ({ sale }) => {
  return (
    <View style={styles.container}>
      <View>
        <View>
          <Text style={styles.oldPrice}>
            {groupZeros(sale?.product?.oldPrice)} ₽
          </Text>
        </View>

        <Text style={styles.price}>{groupZeros(sale?.product?.price)} ₽</Text>
        <Text style={styles.title}>{sale?.product?.title}</Text>
        <Pressable style={styles.button}>
          <Text style={styles.button_text}>Перейти</Text>
        </Pressable>
      </View>
      <View>
        <Image
          style={{
            width: 80,
            height: 133,
            backgroundColor: '#fff',
            objectFit: 'contain',
          }}
          source={{
            uri: sale?.product?.productImages?.[0]?.url,
          }}
        />
      </View>
      <Text style={styles.sale}>{sale.sale}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#373D43',
    paddingTop: 7,
    paddingLeft: 18,
    paddingBottom: 13,
    paddingRight: 10,
    height: 114,
    borderRadius: 13,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginRight: 10,
  },

  oldPrice: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 5,
    textDecorationLine: 'line-through',
    textDecorationColor: '#E9E9E9',
    textDecorationStyle: 'solid',
  },

  price: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    marginBottom: 10,
  },

  title: {
    maxWidth: 175,
    marginBottom: 10,
    color: 'rgba(255,255,255,0.97)',
    fontSize: 10,
  },

  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 68,
    height: 17,
    backgroundColor: '#EAB33E',
    borderRadius: 4,
  },

  button_text: {
    fontSize: 7,
    fontWeight: '700',
    color: '#fff',
  },

  sale: {
    fontSize: 23,
    fontWeight: '700',
    color: '#fff',
    alignSelf: 'flex-start',
  },
});

export default Banner;
