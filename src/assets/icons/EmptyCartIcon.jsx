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

const EmptyCartIcon = () => {
  return (
    <Svg
      width="121"
      height="124"
      viewBox="0 0 121 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <G>
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M48.6923 9.84653C45.8481 4.02049 39.9271 0 33.0625 0C23.8613 0 16.3419 7.21053 15.689 16.3422C8.92516 18.2908 4 24.2638 4 31.3333C4 39.6758 10.8587 46.5202 19.5 47H48.5625C58.1841 47 66 38.6712 66 28.3958C66 18.4945 58.345 10.4242 48.6923 9.84653Z"
          fill="#CEC3C3"
          fillOpacity="0.8"
          shapeRendering="crispEdges"
        />
      </G>
      <Path
        d="M87.0604 81.5907C86.1851 79.9927 84.513 79.0002 82.6967 79.0002H48.5399C44.8048 79.0002 41.518 76.9502 39.8247 73.8502L22.9881 43.1523C22.4412 42.1551 22.2709 41.0515 22.4298 40.0068C21.5458 39.1043 21 37.8663 21 36.5002C21 33.7388 23.2296 31.5002 25.9801 31.5002H100.681C100.846 31.5002 101.008 31.5082 101.168 31.5238L102.018 29.722C103.665 26.2281 107.17 24.0002 111.02 24.0002H116.02C118.77 24.0002 121 26.2388 121 29.0002C121 31.7616 118.77 34.0002 116.02 34.0002H114.899C112.542 34.0002 110.396 35.3629 109.386 37.5008L95.3018 67.3137C93.9268 70.2242 94.0326 73.6217 95.5859 76.4402L99.8346 84.1502C103.47 90.8502 98.6892 99.0002 91.1195 99.0002H36.3387C33.5882 99.0002 31.3586 96.7617 31.3586 94.0002C31.3586 91.2387 33.5882 89.0002 36.3387 89.0002H82.6968C86.4846 89.0002 88.8858 84.9227 87.0604 81.5907Z"
        fill="#6C4E4E"
      />
      <Path
        d="M91.1194 104C96.5975 104 101.03 108.5 101.03 114C101.03 119.5 96.5975 124 91.1194 124C85.6413 124 81.1592 119.5 81.1592 114C81.1592 108.5 85.6413 104 91.1194 104Z"
        fill="#6C4E4E"
      />
      <Path
        d="M41.3186 104C46.7967 104 51.229 108.5 51.229 114C51.229 119.5 46.7967 124 41.3186 124C35.8405 124 31.3585 119.5 31.3585 114C31.3585 108.5 35.8405 104 41.3186 104Z"
        fill="#6C4E4E"
      />
      <Path d="M80.7605 49.0003H50.88V59.0003H80.7605V49.0003Z" fill="white" />
      <Defs>
        <Filter
          id="filter0_d_5737_271"
          x="0"
          y="0"
          width="70"
          height="55"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <FeFlood floodOpacity="0" result="BackgroundImageFix" />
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
            result="effect1_dropShadow_5737_271"
          />
          <FeBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_5737_271"
            result="shape"
          />
        </Filter>
      </Defs>
    </Svg>
  );
};

export default EmptyCartIcon;
