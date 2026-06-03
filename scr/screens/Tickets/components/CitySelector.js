import React from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import Text from '../../../components/text';

function CityChip({ city, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={() => onPress(city)}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
        backgroundColor: selected ? '#6C63FF' : '#1A1A1A',
        borderWidth: 1,
        borderColor: selected ? '#6C63FF' : '#2A2A2A',
      }}
    >
      <Text
        style={{
          fontFamily: 'Mulish-SemiBold',
          fontSize: 13,
          color: selected ? '#FFFFFF' : '#9C9C9C',
        }}
      >
        {city.name}
      </Text>
    </TouchableOpacity>
  );
}

function CitySelector({ cities, selectedCityId, onSelectCity }) {
  return (
    <View style={{ marginBottom: 24 }}>
      <FlatList
        data={cities}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        renderItem={({ item }) => (
          <CityChip
            city={item}
            selected={selectedCityId === item.id}
            onPress={onSelectCity}
          />
        )}
      />
    </View>
  );
}

export default CitySelector;
