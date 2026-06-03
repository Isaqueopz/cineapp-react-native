import React, { useRef } from 'react';
import { Animated, Pressable, View } from 'react-native';
import { Clapperboard, Heart, Ticket, BookMarked } from 'lucide-react-native';

const ICONS = {
  HomeStack: Clapperboard,
  Favorites: Heart,
  Tickets: Ticket,
  MyTickets: BookMarked,
};

function Tabbar({ insets, state, navigation }) {
  const handlePress = (route) => navigation.navigate(route.name);

  return (
    <View
      style={{
        paddingBottom: insets.bottom,
        flexDirection: 'row',
        backgroundColor: '#0D0D0D',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
      }}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const Icon = ICONS[route.name];

        return (
          <TabItem
            key={route.name}
            isFocused={isFocused}
            onPress={() => handlePress(route)}
            Icon={Icon}
          />
        );
      })}
    </View>
  );
}

function TabItem({ isFocused, onPress, Icon }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.82,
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

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ flex: 1, alignItems: 'center', paddingVertical: 14 }}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Icon
          size={24}
          color={isFocused ? '#6C63FF' : '#9C9C9C'}
          strokeWidth={isFocused ? 2.5 : 1.8}
        />
      </Animated.View>
      {isFocused && (
        <View
          style={{
            marginTop: 4,
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: '#6C63FF',
          }}
        />
      )}
    </Pressable>
  );
}

export default Tabbar;
