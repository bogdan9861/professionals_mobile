import { View, Text } from 'react-native';
import React from 'react';
import Svg, { Path } from 'react-native-svg';

const KeyIcon = () => {
  return (
    <Svg
      width="23"
      height="23"
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23 7.90625C23 12.2728 19.4603 15.8125 15.0938 15.8125H10.0625V18.6875H7.1875V21.5625L5.75 23H0V17.25L7.42255 9.82745C7.26901 9.21241 7.1875 8.56885 7.1875 7.90625C7.1875 3.53974 10.7272 0 15.0938 0C19.4603 0 23 3.53974 23 7.90625ZM18.6875 5.75C18.6875 6.5439 18.0439 7.1875 17.25 7.1875C16.4561 7.1875 15.8125 6.5439 15.8125 5.75C15.8125 4.9561 16.4561 4.3125 17.25 4.3125C18.0439 4.3125 18.6875 4.9561 18.6875 5.75Z"
        fill="black"
        fillOpacity="0.9"
      />
    </Svg>
  );
};

export default KeyIcon;
