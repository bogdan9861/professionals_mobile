import {
  View,
  Text,
  Pressable,
  PressableProps,
  StyleSheet,
} from 'react-native';
import React from 'react';

const Button = (props: PressableProps) => {
  return (
    <Pressable {...props} style={[props.style, styles.button]}>
      <Text style={styles.button_text}>{props.children}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#01444A',
    width: '100%',
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    borderRadius: 13,
  },

  button_text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default Button;
