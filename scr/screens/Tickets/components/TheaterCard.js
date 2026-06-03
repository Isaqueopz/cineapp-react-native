import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { MapPin, ChevronRight } from 'lucide-react-native';
import Text, { Title, Paragraph } from '../../../components/text';

function TheaterCard({ theater, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={() => onPress(theater)}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: selected ? '#1A1640' : '#141414',
        borderRadius: 12,
        padding: 16,
        marginBottom: 10,
        marginHorizontal: 20,
        borderWidth: 1,
        borderColor: selected ? '#6C63FF' : '#222222',
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: selected ? '#6C63FF22' : '#1E1E1E',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}
      >
        <MapPin size={18} color={selected ? '#6C63FF' : '#9C9C9C'} />
      </View>
      <View style={{ flex: 1 }}>
        <Title style={{ fontSize: 14, marginBottom: 2 }}>{theater.name}</Title>
        <Paragraph style={{ fontSize: 12 }}>{theater.city}</Paragraph>
      </View>
      <ChevronRight size={18} color={selected ? '#6C63FF' : '#3A3A3A'} />
    </TouchableOpacity>
  );
}

export default TheaterCard;
