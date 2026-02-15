import { View, Text, Pressable, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import CheckIcon from '../assets/icons/CheckIcon';

const CheckBox = ({ isActive, onChange, containerStyle }) => {
  const [active, setActive] = useState(isActive);

  const handleChange = () => {
    if (onChange) {
      onChange(active);
    }

    setActive(!active);
  };

  return (
    <View style={containerStyle}>
      <Pressable
        style={[
          styles.checkbox,
          active ? { backgroundColor: '#468BF3', borderWidth: 0 } : {},
        ]}
        onPress={handleChange}
      >
        {active && <CheckIcon size={7} />}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  checkbox: {
    width: 15,
    height: 15,
    borderColor: 'rgba(0,0,0,0.3)',
    borderWidth: 1,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CheckBox;
