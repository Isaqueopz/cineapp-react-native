import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  TextInput,
  View,
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Paragraph } from '../../components/text';
import PopularMovieItem from '../Home/components/PopularMovieItem';
import useTmdb from '../../hooks/useTmdb';

function Search() {
  const { searchMovies, loading } = useTmdb();
  const { goBack } = useNavigation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleChangeText = useCallback(
    (text) => {
      setQuery(text);

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      if (text.trim().length === 0) {
        setResults(null);
        return;
      }

      debounceRef.current = setTimeout(async () => {
        const movies = await searchMovies(text.trim());
        setResults(movies);
      }, 500);
    },
    [searchMovies],
  );

  const renderEmpty = () => {
    if (loading) return null;

    if (results === null) {
      return (
        <View style={{ flex: 1, alignItems: 'center', marginTop: 80 }}>
          <Paragraph style={{ fontSize: 14, textAlign: 'center' }}>
            Digite para buscar um filme...
          </Paragraph>
        </View>
      );
    }

    if (results.length === 0) {
      return (
        <View style={{ flex: 1, alignItems: 'center', marginTop: 80 }}>
          <Paragraph style={{ fontSize: 14, textAlign: 'center' }}>
            {`Nenhum resultado encontrado para '${query}'`}
          </Paragraph>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          gap: 12,
        }}
      >
        <Pressable
          onPress={goBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ padding: 4 }}
        >
          <ArrowLeft size={22} color="#FFFFFF" />
        </Pressable>

        <TextInput
          autoFocus
          value={query}
          onChangeText={handleChangeText}
          placeholder="Buscar filmes..."
          placeholderTextColor="#9C9C9C"
          style={{
            flex: 1,
            height: 44,
            backgroundColor: 'rgba(255,255,255,0.07)',
            borderRadius: 12,
            paddingHorizontal: 16,
            color: '#FFFFFF',
            fontFamily: 'Mulish-Regular',
            fontSize: 14,
          }}
        />
      </View>

      {loading && (
        <View style={{ paddingVertical: 20, alignItems: 'center' }}>
          <ActivityIndicator size="small" color="#6C63FF" />
        </View>
      )}

      <FlatList
        data={results ?? []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <PopularMovieItem item={item} />}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24, flexGrow: 1 }}
        ListEmptyComponent={renderEmpty}
      />
    </SafeAreaView>
  );
}

export default Search;
