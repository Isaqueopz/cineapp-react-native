import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

export function SkeletonBox({ width, height, borderRadius = 8, style }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: 'rgba(255,255,255,0.1)',
          opacity,
        },
        style,
      ]}
    />
  );
}

export function SkeletonMovieCard() {
  return <SkeletonBox width={148} height={220} borderRadius={14} />;
}

export function SkeletonPopularItem() {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.07)',
        borderRadius: 14,
        overflow: 'hidden',
        marginHorizontal: 20,
        marginBottom: 14,
      }}
    >
      <SkeletonBox width={90} height={130} borderRadius={0} />
      <View style={{ flex: 1, padding: 12, gap: 10, justifyContent: 'center' }}>
        <SkeletonBox width="80%" height={14} borderRadius={6} />
        <SkeletonBox width="50%" height={11} borderRadius={6} />
        <SkeletonBox width="65%" height={11} borderRadius={6} />
      </View>
    </View>
  );
}
