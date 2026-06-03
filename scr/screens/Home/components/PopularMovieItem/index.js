import React, { useRef } from 'react';
import { Animated, FlatList, Image, Pressable, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Title, Paragraph } from '../../../../components/text';
import useTmdb from '../../../../hooks/useTmdb';

function PopularMovieItem({ item }) {
  const { genres } = useTmdb();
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

  return (
    <Pressable
      onPress={goToDetail}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ marginHorizontal: 20, marginBottom: 14 }}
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
          style={{ width: 90, height: 130 }}
          source={{ uri: `https://image.tmdb.org/t/p/w185${item.poster_path}` }}
          resizeMode="cover"
        />

        <View style={{ flex: 1, padding: 12, gap: 6 }}>
          <Title numberOfLines={2} style={{ fontSize: 15 }}>
            {item.original_title}
          </Title>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Star size={12} color="#FBBF24" fill="#FBBF24" />
            <Paragraph style={{ fontSize: 12 }}>
              {`${Number(item.vote_average).toFixed(1)}/10 IMDb`}
            </Paragraph>
          </View>

          <FlatList
            horizontal
            data={item.genre_ids.slice(0, 3)}
            keyExtractor={(id) => String(id)}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ alignItems: 'center' }}
            renderItem={({ item: genreId }) => {
              const genre = genres.find((g) => g.id === genreId);
              if (!genre) return null;
              return (
                <View
                  style={{
                    backgroundColor: 'rgba(99, 102, 241, 0.15)',
                    borderWidth: 1,
                    borderColor: 'rgba(165, 180, 252, 0.3)',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    borderRadius: 100,
                    marginRight: 6,
                  }}
                >
                  <Paragraph style={{ color: '#C4B5FD', fontSize: 10, lineHeight: 13 }}>
                    {genre.name}
                  </Paragraph>
                </View>
              );
            }}
          />
        </View>
      </Animated.View>
    </Pressable>
  );
}

export default PopularMovieItem;
