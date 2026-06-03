import React, { useRef } from 'react';
import { Animated, Image, Pressable, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Title, Paragraph } from '../../../../components/text';

const CARD_WIDTH = 148;
const CARD_HEIGHT = 220;

function MovieItem({ item }) {
  const { navigate } = useNavigation();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.94,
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
    >
      <Animated.View
        style={{
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          borderRadius: 14,
          overflow: 'hidden',
          transform: [{ scale }],
        }}
      >
        <Image
          style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
          source={{ uri: `https://image.tmdb.org/t/p/w342${item.poster_path}` }}
          resizeMode="cover"
        />

        <LinearGradient
          colors={['transparent', 'rgba(13,13,13,0.85)', '#0D0D0D']}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: CARD_HEIGHT * 0.55,
            justifyContent: 'flex-end',
            padding: 10,
          }}
        >
          <Title numberOfLines={2} style={{ fontSize: 13 }}>
            {item.original_title}
          </Title>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
            <Star size={11} color="#FBBF24" fill="#FBBF24" />
            <Paragraph style={{ fontSize: 11, marginLeft: 4 }}>
              {Number(item.vote_average).toFixed(1)}
            </Paragraph>
          </View>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

export default MovieItem;
