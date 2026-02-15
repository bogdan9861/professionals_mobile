import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import React, { useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import DropDownIcon from '../assets/icons/DropDownIcon';
import { useNavigation, useRoute } from '@react-navigation/native';
import { groupZeros } from '../utils/groupZeros';
import SBPIcon from '../assets/icons/SBPIcon';

const Payment = () => {
  const { params } = useRoute();
  const navigaiton = useNavigation();

  const discount = useMemo(() => {
    if (!params?.Cart) return;

    const differenceArray = params?.Cart.map(item => {
      if (!item?.oldPrice) return;

      return item?.oldPrice - item?.price;
    });

    console.log('differenceArray', differenceArray);

    return differenceArray.reduce((prev, current) => prev + current, 0);
  }, [params]);

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Pressable style={{ zIndex: 1000 }} onPress={() => navigaiton.goBack()}>
          <DropDownIcon
            style={{ transform: [{ rotate: '90deg' }] }}
            size={17}
            opacity={1}
            color={'#468BF3'}
          />
        </Pressable>
        <Text style={styles.title}>Оформление</Text>
        <View style={styles.wrapper}>
          <View style={styles.body}>
            <View style={{ paddingHorizontal: 22 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 17,
                }}
              >
                <Text style={{ fontSize: 20, fontWeight: '500' }}>
                  Ваш заказ
                </Text>
                <Text style={{ color: 'rgba(0,0,0,0.4)' }}>
                  {params?.CartLength} товара
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 17,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '300' }}>Товары</Text>
                <Text style={{ color: 'rgba(0,0,0,0.4)' }}>
                  {groupZeros(params?.CartPriceWithoutDiscount)} ₽
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 17,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '300' }}>Скидка</Text>
                <Text style={{ color: '#38BC14', fontWeight: '500' }}>
                  -{discount} ₽
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 17,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '300' }}>
                  Доставка
                </Text>
                <Text style={{ color: '#38BC14', fontWeight: '500' }}>
                  Без доплат
                </Text>
              </View>
            </View>
            <View
              style={{
                width: '100%',
                height: 1,
                backgroundColor: 'rgba(0,0,0,0.1)',
              }}
            ></View>
            <View style={{ paddingHorizontal: 22 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 17,
                  marginBottom: 25,
                }}
              >
                <Text style={{ fontSize: 20, fontWeight: '500' }}>Итого</Text>
                <Text
                  style={{
                    color: 'rgba(0,0,0)',
                    fontSize: 16,
                    fontWeight: '700',
                  }}
                >
                  {groupZeros(params?.CartPrice)} ₽
                </Text>
              </View>

              <Pressable style={styles.button}>
                <SBPIcon />
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: '500',
                    fontSize: 16,
                  }}
                >
                  Оплатить
                </Text>
              </Pressable>

              <Text style={{ fontSize: 13, fontWeight: '300' }}>
                Нажимая на кнопку, вы соглашаетесь с{' '}
                <Text style={{ color: '#2967E5' }}>Условиями обработки </Text>
                персональных данных, а так же с{' '}
                <Text style={{ color: '#2967E5' }}>Условиями продажи</Text>
              </Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 20,
  },

  title: {
    position: 'absolute',
    top: -10,
    left: 0,
    textAlign: 'center',
    width: Dimensions.get('screen').width,
    fontSize: 25,
    fontWeight: '500',
  },

  wrapper: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  body: {
    backgroundColor: '#fff',
    width: '100%',

    paddingTop: 28,
    paddingBottom: 15,
    borderRadius: 13,
  },

  button: {
    width: '100%',
    backgroundColor: '#1E2261',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 45,
    borderRadius: 7,
    marginBottom: 21,
  },
});

export default Payment;
