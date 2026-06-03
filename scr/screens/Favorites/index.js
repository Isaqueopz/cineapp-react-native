import React from 'react';
import { SafeAreaView, SectionList, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { Title, TitleSecondary, Paragraph } from '../../components/text';
import useFavorites from '../../hooks/useFavorites';
import FavoriteMovieItem from './components/FavoriteMovieItem';

function SectionHeader({ title, count }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
      }}
    >
      <Title style={{ fontSize: 15 }}>{title}</Title>
      <View
        style={{
          backgroundColor: 'rgba(108,99,255,0.18)',
          paddingHorizontal: 10,
          paddingVertical: 3,
          borderRadius: 100,
        }}
      >
        <Paragraph style={{ color: '#A5B4FC', fontSize: 11 }}>
          {count === 1 ? '1 filme' : `${count} filmes`}
        </Paragraph>
      </View>
    </View>
  );
}

function Favorites() {
  const { favorites, favoritesByGenre, removeFavorite } = useFavorites();

  if (favorites.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
        <View style={{ paddingHorizontal: 20, paddingVertical: 16 }}>
          <TitleSecondary className="text-2xl">Favoritos</TitleSecondary>
        </View>
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}
        >
          <Heart size={48} color="rgba(255,255,255,0.15)" />
          <Paragraph className="text-base">Nenhum favorito ainda</Paragraph>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <SectionList
        sections={favoritesByGenre}
        keyExtractor={(movie) => String(movie.id)}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              paddingHorizontal: 20,
              paddingVertical: 16,
            }}
          >
            <TitleSecondary className="text-2xl">Favoritos</TitleSecondary>
            <View
              style={{
                backgroundColor: 'rgba(239,68,68,0.18)',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 100,
                alignSelf: 'center',
              }}
            >
              <Paragraph style={{ color: '#FCA5A5', fontSize: 12 }}>
                {favorites.length === 1 ? '1 filme' : `${favorites.length} filmes`}
              </Paragraph>
            </View>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <SectionHeader title={section.title} count={section.data.length} />
        )}
        renderItem={({ item }) => <FavoriteMovieItem item={item} onRemove={removeFavorite} />}
        ListFooterComponent={<View style={{ height: 24 }} />}
      />
    </SafeAreaView>
  );
}

export default Favorites;
