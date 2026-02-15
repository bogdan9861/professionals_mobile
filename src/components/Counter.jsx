import { View, Text, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import MinusIcon from '../assets/icons/MinusIcon';
import PlusIcon from '../assets/icons/PlusIcon';

const Counter = ({ onChange, product }) => {
  const [count, setCount] = useState(1);

  const handlePress = () => {};

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          backgroundColor: 'rgba(197, 197, 197, 0.3)',
          width: 85,
          height: 31,
          borderRadius: 9,
        }}
      >
        <Pressable
          style={{
            zIndex: 999,
            paddingVertical: 14,
            paddingHorizontal: 5,
          }}
          onPress={() => {
            const value = count > 1 ? count - 1 : count;

            setCount(value);
            onChange('decrese', product, value);
          }}
        >
          <MinusIcon />
        </Pressable>
        <Text style={{ fontSize: 12 }}>{count}</Text>
        <Pressable
          style={{ zIndex: 999, paddingVertical: 14, paddingHorizontal: 5 }}
          onPress={() => {
            const value = count + 1;

            setCount(value);
            onChange('increse', product, value);
          }}
        >
          <PlusIcon />
        </Pressable>
      </View>
    </View>
  );
};

export default Counter;
