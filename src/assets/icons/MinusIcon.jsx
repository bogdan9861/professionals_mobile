import { View, Text } from 'react-native';
import React from 'react';
import { Line, Svg } from 'react-native-svg';

const MinusIcon = () => {
  return (
    <Svg
      width="9"
      height="1"
      viewBox="0 0 9 1"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Line y1="0.5" x2="9" y2="0.5" stroke="#9565C5" />
    </Svg>
  );
};

export default MinusIcon;
