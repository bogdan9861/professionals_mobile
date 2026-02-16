import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
} from 'react-native';
import React from 'react';

const Input = (props: TextInputProps) => {
  return (
    <View style={{ marginTop: 19 }}>
      <View style={{ position: 'relative', height: 58 }}>
        <View style={styles.icon}>{props.icon}</View>
        <TextInput
          placeholderTextColor={'#BFC1C9'}
          {...props}
          style={[props.icon ? { paddingLeft: 59 } : {}, styles.input]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    width: '100%',
    height: '100%',
    padding: 20,
    backgroundColor: '#F2F3F7',
    fontSize: 14,
    color: '#000',
    borderRadius: 10,
    borderColor: '#DDDCDC',
    borderWidth: 1,
    fontWeight: '600',
  },

  icon: {
    position: 'absolute',
    top: '50%',
    left: 21,
    zIndex: 999,
    transform: [{ translateY: -9 }],
  },
});

export default Input;
