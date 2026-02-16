import React, {useRef, useState} from 'react';
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Dimensions,
} from 'react-native';

const AutoExpandScrollView = props => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [hasAutoScrolled, setHasAutoScrolled] = useState(false);
  const [contentWidth, setContentWidth] = useState(0);
  const [layoutWidth, setLayoutWidth] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent?.contentOffset?.x;
    const maxScrollX = contentWidth - layoutWidth;
    const distanceFromEnd = maxScrollX - offsetX;

    const totalContentWidth = event?.nativeEvent.contentSize?.width;
    const visibleWidth = event?.nativeEvent?.layoutMeasurement?.width;

    if (!contentWidth || !layoutWidth) {
      setContentWidth(totalContentWidth);
      setLayoutWidth(visibleWidth);
    }

    if (distanceFromEnd > 10 && !hasAutoScrolled) {
      scrollViewRef.current?.scrollToEnd({animated: true});
      setHasAutoScrolled(true);
    }

    if (hasAutoScrolled) {
      setIsInteracting(true);
    }
  };

  const handleScrollEndDrag = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    if (!hasAutoScrolled) return;

    const offsetX = event.nativeEvent.contentOffset.x;
    const maxScrollX = contentWidth - layoutWidth;

    const distanceFromEnd = maxScrollX - offsetX;

    if (distanceFromEnd > 30) {
      scrollViewRef.current?.scrollTo({x: 0});
      setIsInteracting(true);
      setHasAutoScrolled(false);
    } else {
      scrollViewRef.current?.scrollToEnd({animated: true});
    }
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      horizontal
      onTouchEnd={handleScroll}
      onMomentumScrollEnd={handleScrollEndDrag}
      scrollEventThrottle={16}
      showsHorizontalScrollIndicator={false}
      pagingEnabled={false}
      snapToInterval={Dimensions.get('window').width}
      decelerationRate="fast"
      style={props.style}>
      {props.children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    height: 80,
  },
  item: {
    height: 80,
  },
});

export default AutoExpandScrollView;
