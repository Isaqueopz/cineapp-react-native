import React, { useEffect, useRef, useState } from 'react';
import { Pressable, SafeAreaView, SectionList, View } from 'react-native';
import { Search } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

import useTmdb from '../../hooks/useTmdb';
import HorizontalMoviesList from './components/HorizontalMoviesList';
import VerticalMoviesList from './components/VerticalMoviesList';
import HeaderSection from './components/HeaderSection';
import { TitleSecondary } from '../../components/text';
import { SkeletonMovieCard, SkeletonPopularItem } from '../../components/skeleton';

const SKELETON_DATA = Array.from({ length: 5 }, (_, i) => ({ id: `sk-${i}` }));

function Home() {
  const { getNowPlaying, getPopularMovies, sectionedMovies, nowPlayingMovies, popularMovies } =
    useTmdb();
  const { navigate } = useNavigation();
  const [initialLoading, setInitialLoading] = useState(true);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    Promise.all([getNowPlaying(), getPopularMovies()]).finally(() => {
      if (mounted.current) setInitialLoading(false);
    });
    return () => {
      mounted.current = false;
    };
  }, []);

  const renderItem = ({ section, index }) => {
    if (section.orientation === 'horizontal' && index === 0) {
      if (initialLoading && nowPlayingMovies.length === 0) {
        return (
          <View style={{ flexDirection: 'row', paddingLeft: 20, gap: 21 }}>
            {SKELETON_DATA.map((sk) => (
              <SkeletonMovieCard key={sk.id} />
            ))}
          </View>
        );
      }
      return <HorizontalMoviesList nowPlayingMovies={section.data} />;
    }
    if (section.orientation === 'vertical' && index === 0) {
      if (initialLoading && popularMovies.length === 0) {
        return (
          <View>
            {SKELETON_DATA.map((sk) => (
              <SkeletonPopularItem key={sk.id} />
            ))}
          </View>
        );
      }
      return <VerticalMoviesList popularMoviesData={section.data} />;
    }
    return null;
  };

  const renderSectionHeader = ({ section }) => <HeaderSection title={section.title} />;

  const skeletonSections = [
    { title: 'Now Showing', data: [{}], orientation: 'horizontal' },
    { title: 'Popular Movies', data: [{}], orientation: 'vertical' },
  ];

  const sections = initialLoading && sectionedMovies.length === 0 ? skeletonSections : sectionedMovies;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <TitleSecondary className="text-2xl">Cine</TitleSecondary>
            <TitleSecondary className="text-2xl" style={{ color: '#6C63FF' }}>App</TitleSecondary>
          </View>
          <Pressable
            onPress={() => navigate('Search')}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.07)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Search size={20} color="#9C9C9C" />
          </Pressable>
        </View>
        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginTop: 12 }} />
      </View>

      <SectionList
        sections={sections}
        stickySectionHeadersEnabled={false}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

export default Home;
