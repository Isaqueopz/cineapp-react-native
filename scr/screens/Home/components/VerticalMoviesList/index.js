import React from 'react';
import { FlatList, View } from 'react-native';
import PopularMovieItem from '../PopularMovieItem';

function VerticalMoviesList({ popularMoviesData }) {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={popularMoviesData}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <PopularMovieItem item={item} />}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />
    </View>
  );
}

export default VerticalMoviesList;
