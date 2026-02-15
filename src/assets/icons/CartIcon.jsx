import { View, Text } from 'react-native';
import React from 'react';
import { Path, Svg } from 'react-native-svg';

const CartIcon = () => {
  return (
    <Svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M11.2143 1.69048L10.0238 5.85714H3.10518M10.619 8.2381H3.47619L2.28571 0.5H0.5M8.2381 1.9881H6.75M6.75 1.9881H5.2619M6.75 1.9881V3.47619M6.75 1.9881V0.5M4.07143 10.619C4.07143 10.9478 3.80493 11.2143 3.47619 11.2143C3.14745 11.2143 2.88095 10.9478 2.88095 10.619C2.88095 10.2903 3.14745 10.0238 3.47619 10.0238C3.80493 10.0238 4.07143 10.2903 4.07143 10.619ZM10.619 10.619C10.619 10.9478 10.3526 11.2143 10.0238 11.2143C9.69506 11.2143 9.42857 10.9478 9.42857 10.619C9.42857 10.2903 9.69506 10.0238 10.0238 10.0238C10.3526 10.0238 10.619 10.2903 10.619 10.619Z"
        stroke="white"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};

export default CartIcon;
