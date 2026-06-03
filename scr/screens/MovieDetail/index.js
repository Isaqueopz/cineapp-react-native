import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  View,
  Pressable,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Star, Clock, Calendar, Heart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Title, TitleSecondary, Paragraph } from '../../components/text';
import WatchProviders from '../../components/watchProviders';
import useTmdb from '../../hooks/useTmdb';
import useFavorites from '../../hooks/useFavorites';

function MovieDetail({ route }) {
  const { item } = route.params;
  const { goBack } = useNavigation();
  const { getMovieDetail, getWatchProviders, clearWatchProviders } = useTmdb();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const favorited = isFavorite(item.id);

  const handleFavoritePress = () => {
    if (favorited) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  useEffect(() => {
    Promise.all([
      getMovieDetail(item.id).then(setDetail),
      getWatchProviders(item.id),
    ]).finally(() => setLoading(false));

    return () => clearWatchProviders();
  }, [item.id]);

  const backdropUri = `https://image.tmdb.org/t/p/w780${item.backdrop_path || item.poster_path}`;

  const runtime = detail?.runtime
    ? `${Math.floor(detail.runtime / 60)}h ${detail.runtime % 60}min`
    : null;

  const year = detail?.release_date ? detail.release_date.slice(0, 4) : null;

  const cast = detail?.credits?.cast?.slice(0, 10) ?? [];

  return (
    <View style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <ScrollView bounces showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={{ height: 340 }}>
          <Image
            source={{ uri: backdropUri }}
            style={{ width: '100%', height: 340 }}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(13,13,13,0.2)', 'rgba(13,13,13,0.7)', '#0D0D0D']}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200 }}
          />
          <Pressable
            onPress={handleFavoritePress}
            hitSlop={8}
            style={{
              position: 'absolute',
              top: 72,
              right: 16,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(0,0,0,0.55)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Heart
              size={20}
              color={favorited ? '#EF4444' : '#FFFFFF'}
              fill={favorited ? '#EF4444' : 'transparent'}
            />
          </Pressable>
        </View>

        {/* Content */}
        <View style={{ paddingHorizontal: 20, marginTop: -20 }}>
          <TitleSecondary className="text-2xl leading-tight mb-2">
            {item.title || item.original_title}
          </TitleSecondary>

          {/* Meta row */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Star size={14} color="#FBBF24" fill="#FBBF24" />
              <Paragraph className="text-sm text-white">
                {Number(item.vote_average).toFixed(1)}
              </Paragraph>
            </View>
            {runtime && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Clock size={14} color="#9C9C9C" />
                <Paragraph className="text-sm">{runtime}</Paragraph>
              </View>
            )}
            {year && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Calendar size={14} color="#9C9C9C" />
                <Paragraph className="text-sm">{year}</Paragraph>
              </View>
            )}
          </View>

          {/* Genres */}
          {detail?.genres?.length > 0 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
              {detail.genres.map((genre) => (
                <View
                  key={genre.id}
                  style={{
                    backgroundColor: '#1E1B4B',
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 100,
                  }}
                >
                  <Paragraph className="text-[#A5B4FC] text-xs">{genre.name}</Paragraph>
                </View>
              ))}
            </View>
          )}

          {/* Overview */}
          {loading && (
            <ActivityIndicator color="#6C63FF" style={{ marginVertical: 20 }} />
          )}

          {detail?.overview ? (
            <>
              <Title className="text-base mb-2">Sinopse</Title>
              <Paragraph className="text-lg leading-relaxed" style={{ lineHeight: 22 }}>
                {detail.overview}
              </Paragraph>
            </>
          ) : null}

          {/* Where to Watch */}
          <WatchProviders />

          {/* Cast */}
          {cast.length > 0 && (
            <View style={{ marginTop: 24 }}>
              <Title className="text-base mb-12">Elenco</Title>
              <FlatList
                horizontal
                data={cast}
                keyExtractor={(actor) => String(actor.id)}
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                style={{ marginTop: 12 }}
                renderItem={({ item: actor }) => (
                  <View style={{ alignItems: 'center', width: 72 }}>
                    {actor.profile_path ? (
                      <Image
                        source={{
                          uri: `https://image.tmdb.org/t/p/w185${actor.profile_path}`,
                        }}
                        style={{ width: 60, height: 60, borderRadius: 30 }}
                        resizeMode="cover"
                      />
                    ) : (
                      <View
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 30,
                          backgroundColor: 'rgba(255,255,255,0.1)',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      />
                    )}
                    <Paragraph
                      numberOfLines={2}
                      className="text-center text-xs mt-2"
                      style={{ textAlign: 'center' }}
                    >
                      {actor.name}
                    </Paragraph>
                  </View>
                )}
              />
            </View>
          )}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </View>
  );
}

export default MovieDetail;
