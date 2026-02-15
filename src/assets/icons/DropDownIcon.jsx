import { View, Text } from 'react-native';
import React from 'react';
import { Path, Svg } from 'react-native-svg';

const DropDownIcon = ({ color, size, style, opacity }) => {
  return (
    <Svg
      style={style}
      width={size || 15}
      height={size ? size - 6 : 9}
      viewBox="0 0 15 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M12.9168 0.348989C13.3943 -0.116329 14.1661 -0.116329 14.6431 0.348989C14.8814 0.581409 15 0.886224 15 1.19199C15 1.49633 14.8814 1.80067 14.6431 2.03404L7.50009 9L0.357554 2.03261C-0.119429 1.56729 -0.118941 0.81383 0.357554 0.348989C0.834537 -0.116329 1.60738 -0.116329 2.08387 0.348989L7.50009 5.63275L12.9168 0.348989Z"
        fill={color || 'black'}
        fillOpacity={opacity || '0.4'}
      />
    </Svg>
  );
};

export default DropDownIcon;
