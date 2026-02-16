import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeIcon from '../assets/icons/HomeIcon';
import MenuIcon from '../assets/icons/MenuIcon';
import CartIcon from '../assets/icons/Cart2Icon';
import FavoriteIcon from '../assets/icons/FavoriteIcon';
import ProfileIcon from '../assets/icons/ProfileIcon';
import { useNavigation, useRoute } from '@react-navigation/native';

const NavigationMenu = () => {
  const navigation = useNavigation();
  const { name } = useRoute();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.navigate('Home')}>
        <HomeIcon color={name === 'Home' ? '#9C9FFB' : '#636267'} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Catalog')}>
        <MenuIcon color={name === 'Catalog' ? '#9C9FFB' : '#636267'} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Cart')}>
        <CartIcon color={name === 'Cart' ? '#9C9FFB' : '#636267'} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Favorites')}>
        <FavoriteIcon
          width={22}
          height={22}
          stroke={name === 'Favorites' ? '#9C9FFB' : '#636267'}
        />
      </Pressable>
      <Pressable>
        <ProfileIcon color={name === 'Profile' ? '#9C9FFB' : '#636267'} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    height: 87,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#26252A',
    width: '100%',
    gap: 51,
    paddingBottom: 13,
  },
});

export default NavigationMenu;
