import { View, Text } from 'react-native';
import React from 'react';
import {
  Defs,
  FeBlend,
  FeColorMatrix,
  FeComposite,
  FeFlood,
  FeGaussianBlur,
  FeOffset,
  Filter,
  G,
  Path,
  Svg,
} from 'react-native-svg';

const EmptyFavorite = () => {
  return (
    <Svg width="116" height="103" viewBox="0 0 116 103" fill="none">
      <Path
        d="M34.0344 68.3773L68.0783 101.123C69.251 102.25 69.8371 102.814 70.5285 102.953C70.8399 103.016 71.1602 103.016 71.4716 102.953C72.163 102.814 72.7491 102.25 73.9218 101.123L107.966 68.3773C117.544 59.1643 118.707 44.0032 110.651 33.3717L109.137 31.3727C99.4995 18.6544 80.1547 20.7873 73.3832 35.3149C72.4264 37.367 69.5737 37.367 68.6169 35.3149C61.8455 20.7873 42.5008 18.6544 32.8635 31.3727L31.3487 33.3717C23.2927 44.0032 24.4559 59.1643 34.0344 68.3773Z"
        fill="#E74444"
      />

      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M48.6923 9.84653C45.8481 4.02049 39.9271 0 33.0625 0C23.8613 0 16.3419 7.21053 15.689 16.3422C8.92516 18.2908 4 24.2638 4 31.3333C4 39.6758 10.8587 46.5202 19.5 47H48.5625C58.1841 47 66 38.6712 66 28.3958C66 18.4945 58.345 10.4242 48.6923 9.84653Z"
        fill="#CEC3C3"
        fillOpacity="0.8"
        shapeRendering="crispEdges"
      />

      <Defs>
        <Filter
          id="filter0_d_5737_594"
          x="0"
          y="0"
          width="70"
          height="55"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <FeFlood flood-opacity="0" result="BackgroundImageFix" />
          <FeColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <FeOffset dy="4" />
          <FeGaussianBlur stdDeviation="2" />
          <FeComposite in2="hardAlpha" operator="out" />
          <FeColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <FeBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_5737_594"
          />
          <FeBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_5737_594"
            result="shape"
          />
        </Filter>
      </Defs>
    </Svg>
  );
};

export default EmptyFavorite;
