import { View, Text } from 'react-native';
import React from 'react';
import { G, Path, Svg } from 'react-native-svg';

const CheckIcon = ({ size }) => {
  return (
    <Svg
      width={13}
      height={11}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <G id="SVGRepo_bgCarrier" stroke-width="0"></G>
      <G
        id="SVGRepo_tracerCarrier"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></G>
      <G id="SVGRepo_iconCarrier">
        <Path
          d="M4 12.6111L8.92308 17.5L20 6.5"
          stroke="#ffffff"
          strokeWidth="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></Path>
      </G>
    </Svg>
  );
};

export default CheckIcon;
