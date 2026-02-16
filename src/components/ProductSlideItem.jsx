import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import AutoExpandScrollView from './AutoExpandScrollView';
import WalletIcon from '../assets/icons/WalletIcon';
import Counter from './Counter';
import Cart2Icon from '../assets/icons/Cart2Icon';
import { groupZeros } from '../utils/groupZeros';
import { useNavigation } from '@react-navigation/native';

const CartItem = ({
  product,
  buttons,
  isFavorites,
  setCart,
  CartLength,
  CartPrice,
  CartPriceWithoutDiscount,
  Cart,
}) => {
  const navigation = useNavigation();

  return (
    <AutoExpandScrollView style={styles.container}>
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 15,
          paddingTop: 20,
          paddingLeft: 13,
          paddingRight: 24,
          paddingBottom: 20,
          width: 370,
        }}
      >
        <View style={styles.inner}>
          <Image
            style={{ width: 145, height: 80, marginRight: 13 }}
            source={{ uri: product?.productImages?.[0].url }}
          />
          <View>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 8 }}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <WalletIcon size={19} />
                <Text
                  style={{ fontSize: 15, color: '#FC3963', fontWeight: '600' }}
                >
                  {groupZeros(product?.price)} ₽
                </Text>
              </View>

              {product?.oldPrice && (
                <Text
                  style={{
                    fontSize: 13,
                    color: 'rgba(0,0,0,0.5)',
                    fontWeight: '600',
                    textDecorationLine: 'line-through',
                    textDecorationColor: '#969696',
                  }}
                >
                  {groupZeros(product.oldPrice)} ₽
                </Text>
              )}
            </View>
            <Text
              style={{
                fontSize: 13,
                fontWeight: '500',
                marginBottom: 5,
                maxWidth: 174,
                color: 'rgba(38,33,33,0.9)',
              }}
            >
              {product?.title}
            </Text>
            <Text
              style={{
                fontSize: 12,
                marginBottom: 10,
                color: 'rgba(38,33,33,0.7)',
                maxWidth: 174,
              }}
            >
              {`${product.description.substring(0, 30)}...`}
            </Text>
            {!isFavorites && (
              <View
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
              >
                <Counter
                  product={product}
                  onChange={(mode, product, value) =>
                    mode === 'increse'
                      ? setCart(prev => [...prev, product])
                      : value > 1
                      ? setCart(prev => prev.filter(p => p.id !== product.id))
                      : null
                  }
                />
                <Pressable
                  style={styles.button}
                  onPress={() =>
                    navigation.navigate('Payment', {
                      CartLength,
                      CartPrice,
                      CartPriceWithoutDiscount,
                      Cart,
                    })
                  }
                >
                  <Text style={styles.button_text}>Купить</Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
        {isFavorites && (
          <Pressable style={styles.addToCartButton}>
            <Cart2Icon color={'#fff'} />
            <Text style={styles.addToCartButton_text}>В корзину</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.buttons}>
        {buttons?.map((button, i) => (
          <Pressable
            style={[
              styles.side_button,
              { backgroundColor: button?.color },
              i === buttons.length - 1
                ? { borderTopRightRadius: 12, borderBottomRightRadius: 12 }
                : {},
            ]}
          >
            <View style={{ marginBottom: 10 }}>{button?.icon}</View>
            <Text style={{ color: '#fff', fontSize: 12 }}>{button?.label}</Text>
          </Pressable>
        ))}
      </View>
    </AutoExpandScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 13,
  },

  inner: {
    flexDirection: 'row',

    marginBottom: 13,
  },

  button: {
    width: 75,
    backgroundColor: 'rgba(197, 197, 197, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    height: 31,
    borderRadius: 9,
  },

  button_text: {
    color: '#468BF3',
    fontWeight: '500',
  },

  addToCartButton: {
    width: '100%',
    backgroundColor: '#468BF3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
    flexDirection: 'row',
    gap: 8,
    height: 38,
  },

  addToCartButton_text: {
    color: '#fff',
    fontWeight: '500',
  },

  buttons: {
    flexDirection: 'row',
    transform: [{ translateX: 0 }],
    zIndex: -1,
  },

  side_button: {
    // height: '100%',
    width: 105,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CartItem;
