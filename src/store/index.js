import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeData = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    console.error('Error saving data:', e);
  }
};

export const removeData = async (key, value) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('Error removing data:', e);
  }
};

export const getData = async (key, value) => {
  try {
    await AsyncStorage.getItem(key);
  } catch (e) {
    console.error('Error getting data:', e);
  }
};
