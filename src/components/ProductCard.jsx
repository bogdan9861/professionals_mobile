import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import React, { useState } from 'react';
import FavoriteIcon from '../assets/icons/FavoriteIcon';
import StarIcon from '../assets/icons/StarIcon';
import CartIcon from '../assets/icons/CartIcon';
import { groupZeros } from '../utils/groupZeros';

const ProductCard = ({ product }) => {
  const [favorite, setFavorite] = useState(false);

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            backgroundColor: '#17B644',
            height: 15,
            width: 54,
            opacity: product?.oldPrice ? 1 : 0,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 3,
          }}
        >
          <Text style={{ fontSize: 8, color: '#fff' }}>Скидка</Text>
        </View>
        <Pressable onPress={() => setFavorite(!favorite)}>
          <FavoriteIcon
            style={{ justifySelf: 'flex-end' }}
            width={17}
            height={15}
            stroke={favorite ? 'transparent' : 'rgba(0,0,0,0.7)'}
            fill={favorite ? '#FF0000' : 'transparent'}
          />
        </Pressable>
      </View>
      <Image
        style={{
          width: 145,
          height: 80,
          objectFit: 'contain',
          marginTop: 12,
          alignSelf: 'center',
          marginBottom: 14,
        }}
        source={{ uri: product?.productImages?.[0].url }}
      />
      <View style={{ marginBottom: 8 }}>
        <Text style={{ fontSize: 15, fontWeight: '600', marginBottom: 3 }}>
          {groupZeros(product?.price)} ₽
        </Text>
        {product?.oldPrice && (
          <Text
            style={{
              fontSize: 10,
              textDecorationLine: 'line-through',
              textDecorationColor: 'rgba(0,0,0,0.4)',
            }}
          >
            {groupZeros(product?.oldPrice)} ₽
          </Text>
        )}
      </View>
      <Text
        style={{
          color: 'rgba(0,0,0,0.7)',
          fontWeight: '500',
          fontSize: 10,
          marginBottom: 10,
        }}
      >
        {product?.title}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            width: 115,
            borderRadius: 4,
            marginTop: 'auto',
            backgroundColor: '#F7F7F7',
            flexDirection: 'row',
            alignItems: 'center',
            padding: 5,
          }}
        >
          <StarIcon size={12} fill={'#FFA319'} />
          <Text style={{ marginLeft: 4, fontSize: 12, fontWeight: '600' }}>
            {product?.averageRating || 0}
          </Text>
          <Text
            style={{
              marginLeft: 4,
              fontSize: 12,
              fontWeight: '600',
              color: '#4E4E4E',
            }}
          >
            | {product?.reviewsCount || 0} отзывов
          </Text>
        </View>
        <Pressable
          style={{
            backgroundColor: '#A69F39',
            width: 25,
            height: 25,
            borderRadius: 8,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CartIcon />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 167,
    minHeight: 228,
    backgroundColor: '#fff',
    paddingTop: 11,
    paddingRight: 13,
    paddingLeft: 7,
    paddingBottom: 17,
    borderRadius: 11,
  },
});

export default ProductCard;
