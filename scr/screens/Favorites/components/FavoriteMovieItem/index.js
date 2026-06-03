import React, { useRef } from 'react';
import { Animated, Image, Pressable, View } from 'react-native';
import { Star, Trash2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Title, Paragraph } from '../../../../components/text';

function FavoriteMovieItem({ item, onRemove }) {
  const { navigate } = useNavigation();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  const goToDetail = () => navigate('MovieDetail', { item });

  const year =
    (item.release_date ?? item.first_air_date ?? '').slice(0, 4) || null;

  return (
    <Pressable
      onPress={goToDetail}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ marginHorizontal: 20, marginBottom: 12 }}
    >
      <Animated.View
        style={{
          flexDirection: 'row',
          backgroundColor: 'rgba(255,255,255,0.07)',
          borderRadius: 14,
          overflow: 'hidden',
          transform: [{ scale }],
        }}
      >
        <Image
          style={{ width: 80, height: 116, borderRadius: 10 }}
          source={{ uri: `https://image.tmdb.org/t/p/w185${item.poster_path}` }}
          resizeMode="cover"
        />

        <View style={{ flex: 1, padding: 12, gap: 6, justifyContent: 'center' }}>
          <Title numberOfLines={2} style={{ fontSize: 15 }}>
            {item.title || item.original_title}
          </Title>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Star size={12} color="#FBBF24" fill="#FBBF24" />
            <Paragraph style={{ fontSize: 12 }}>
              {`${Number(item.vote_average).toFixed(1)}/10`}
            </Paragraph>
          </View>

          {year ? (
            <Paragraph style={{ fontSize: 12 }}>{year}</Paragraph>
          ) : null}
        </View>

        <Pressable
          onPress={() => onRemove(item.id)}
          hitSlop={8}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 16,
          }}
        >
          <Trash2 size={18} color="#EF4444" />
        </Pressable>
      </Animated.View>
    </Pressable>
  );
}

export default FavoriteMovieItem;
