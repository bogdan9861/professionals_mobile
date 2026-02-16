import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const Empty = ({ icon, title, text }) => {
  return (
    <View
      style={{
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={styles.icon_wrapper}>
        <View>{icon}</View>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  icon_wrapper: {
    marginBottom: 21,
    marginHorizontal: 'auto',
  },

  title: {
    fontSize: 25,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },

  text: {
    maxWidth: 304,
    textAlign: 'center',
    marginHorizontal: 'auto',
  },
});

export default Empty;
