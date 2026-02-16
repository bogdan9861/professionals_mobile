import { View, Text } from 'react-native';
import React from 'react';
import { Path, Svg } from 'react-native-svg';

const FavoriteIcon = ({ fill, stroke, width, height }) => {
  return (
    <Svg
      width={width + ''}
      height={height + ''}
      viewBox="0 0 22 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M3.09461 11.0869L9.33872 18.2403C10.2232 19.2535 11.7829 19.2535 12.6674 18.2403L18.9115 11.0869C20.7703 8.95731 21.736 6.27924 20.3394 3.72547C18.7258 0.774899 15.7692 0.171843 13.1998 2.15328C12.3164 2.83452 11.5913 3.61247 11.2372 4.0161C11.1142 4.15636 10.8919 4.15636 10.7689 4.0161C10.4148 3.61247 9.68972 2.83452 8.80628 2.15328C6.23697 0.171843 3.28022 0.774899 1.66669 3.72547C0.270159 6.27924 1.23579 8.95731 3.09461 11.0869Z"
        stroke={stroke}
        fill={fill}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default FavoriteIcon;
