import { View, Text } from 'react-native';
import React from 'react';
import { Path, Svg } from 'react-native-svg';

const HomeIcon = ({ color }) => {
  return (
    <Svg
      width="22"
      height="24"
      viewBox="0 0 22 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M6.71429 23H3.85714C2.27919 23 1 21.718 1 20.1365V9.9996C1 9.1636 1.36447 8.36944 1.99774 7.82543L9.14057 1.68936C10.2106 0.770212 11.7894 0.770212 12.8594 1.68936L20.0023 7.82543C20.6356 8.36944 21 9.1636 21 9.9996V20.1365C21 21.718 19.7209 23 18.1429 23H15.2857M6.71429 23V14.4095C6.71429 13.6188 7.35389 12.9778 8.14286 12.9778H13.8571C14.6461 12.9778 15.2857 13.6188 15.2857 14.4095V23M6.71429 23H15.2857"
        stroke={color}
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};

export default HomeIcon;
