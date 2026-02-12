import { View, Text } from 'react-native';
import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getData } from '../store/index';
import { useNavigation } from '@react-navigation/native';
import { enums } from '../constants';

const Home = () => {
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const token = await getData(enums.TOKEN);

      if (!token) {
        navigation.navigate('Login');
      }
    })();
  }, []);

  return (
    <SafeAreaView>
      <Text>Home</Text>
    </SafeAreaView>
  );
};

export default Home;
