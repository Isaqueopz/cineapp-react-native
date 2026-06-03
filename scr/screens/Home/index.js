import React, { useEffect } from 'react';
import { SafeAreaView, SectionList, View } from 'react-native';
import { Search } from 'lucide-react-native';

import useTmdb from '../../hooks/useTmdb';
import HorizontalMoviesList from './components/HorizontalMoviesList';
import VerticalMoviesList from './components/VerticalMoviesList';
import HeaderSection from './components/HeaderSection';
import { TitleSecondary } from '../../components/text';

function Home() {
  const { getNowPlaying, getPopularMovies, sectionedMovies } = useTmdb();

  useEffect(() => {
    Promise.all([getNowPlaying(), getPopularMovies()]);
  }, []);

  const renderItem = ({ section, index }) => {
    if (section.orientation === 'horizontal' && index === 0) {
      return <HorizontalMoviesList nowPlayingMovies={section.data} />;
    }
    if (section.orientation === 'vertical' && index === 0) {
      return <VerticalMoviesList popularMoviesData={section.data} />;
    }
    return null;
  };

  const renderSectionHeader = ({ section }) => <HeaderSection title={section.title} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 16,
        }}
      >
        <TitleSecondary className="text-2xl">CineApp</TitleSecondary>
        <Search size={22} color="#9C9C9C" />
      </View>

      <SectionList
        sections={sectionedMovies}
        stickySectionHeadersEnabled={false}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

export default Home;
