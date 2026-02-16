import { View, Text } from 'react-native';
import React from 'react';
import { Line, Svg } from 'react-native-svg';

const PlusIcon = () => {
  return (
    <Svg
      width="9"
      height="9"
      viewBox="0 0 9 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Line x1="4.5" x2="4.5" y2="9" stroke="#468BF3" />
      <Line y1="4.5" x2="9" y2="4.5" stroke="#468BF3" />
    </Svg>
  );
};

export default PlusIcon;
