import React from 'react';
import { View, TouchableOpacity, FlatList } from 'react-native';
import Text, { Title, Paragraph } from '../../../components/text';

function HourButton({ hour, onPress }) {
  return (
    <TouchableOpacity
      onPress={() => onPress(hour)}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: '#6C63FF22',
        borderWidth: 1,
        borderColor: '#6C63FF55',
        marginRight: 8,
        marginTop: 8,
      }}
    >
      <Text style={{ fontFamily: 'Mulish-SemiBold', fontSize: 13, color: '#6C63FF' }}>
        {hour}
      </Text>
    </TouchableOpacity>
  );
}

function SessionCard({ session, onSelectHour }) {
  const { movie, hours } = session;

  const badges = [];
  if (movie.dubbed) badges.push('DUB');
  if (movie.subtitled) badges.push('LEG');

  return (
    <View
      style={{
        backgroundColor: '#141414',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        marginHorizontal: 20,
        borderWidth: 1,
        borderColor: '#222222',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
        <Title style={{ fontSize: 15, flex: 1 }}>{movie.name}</Title>
        <View
          style={{
            backgroundColor: '#2A2A2A',
            borderRadius: 4,
            paddingHorizontal: 6,
            paddingVertical: 2,
            marginLeft: 8,
          }}
        >
          <Text style={{ fontSize: 10, color: '#FFCC00', fontFamily: 'Mulish-SemiBold' }}>
            {movie.pg === 'L' ? 'Livre' : `${movie.pg} anos`}
          </Text>
        </View>
      </View>

      {badges.length > 0 && (
        <View style={{ flexDirection: 'row', gap: 6, marginBottom: 8 }}>
          {badges.map((badge) => (
            <View
              key={badge}
              style={{
                backgroundColor: '#1E1E1E',
                borderRadius: 4,
                paddingHorizontal: 6,
                paddingVertical: 2,
              }}
            >
              <Text style={{ fontSize: 10, color: '#9C9C9C' }}>{badge}</Text>
            </View>
          ))}
        </View>
      )}

      <Paragraph style={{ fontSize: 11, marginBottom: 4 }}>Selecione um horário:</Paragraph>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {hours.map((hour) => (
          <HourButton key={hour} hour={hour} onPress={(h) => onSelectHour(movie.name, h)} />
        ))}
      </View>
    </View>
  );
}

export default SessionCard;
