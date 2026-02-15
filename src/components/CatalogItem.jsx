import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const CatalogItem = ({ category }) => {
  const navigation = useNavigation();

  return (
    <Pressable
      style={styles.container}
      onPress={() => navigation.navigate('Home', { CategoryId: category?.id })}
    >
      <Image
        style={{ width: 120, height: 120, objectFit: 'contain' }}
        source={{ uri: category?.imageUrl }}
      />
      <Text
        style={{
          maxWidth: 146,
          textAlign: 'center',
          fontSize: 15,
          fontWeight: '600',
        }}
      >
        {category?.title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 167,

    backgroundColor: '#FFFFFF',
    paddingTop: 10,
    paddingBottom: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },
});

export default CatalogItem;
