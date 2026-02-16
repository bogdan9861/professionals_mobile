import { View, Text } from 'react-native';
import React from 'react';
import { Path, Svg } from 'react-native-svg';

const TrashIcon = ({ color }) => {
  return (
    <Svg
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M7 10V15"
        stroke={color || 'white'}
        stroke-opacity="0.9"
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M11 10V15"
        stroke={color || 'white'}
        stroke-opacity="0.9"
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M1 5H17"
        stroke={color || 'white'}
        stroke-opacity="0.9"
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M3 8V16C3 17.6569 4.34315 19 6 19H12C13.6569 19 15 17.6569 15 16V8"
        stroke={color || 'white'}
        stroke-opacity="0.9"
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M6 3C6 1.89543 6.89543 1 8 1H10C11.1046 1 12 1.89543 12 3V5H6V3Z"
        stroke={color || 'white'}
        stroke-opacity="0.9"
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};

export default TrashIcon;
