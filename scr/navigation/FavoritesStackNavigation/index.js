import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Favorites from '../../screens/Favorites';
import MovieDetail from '../../screens/MovieDetail';

const FavoritesStack = createNativeStackNavigator();

function FavoritesStackNavigation() {
  return (
    <FavoritesStack.Navigator
      initialRouteName="FavoritesScreen"
      screenOptions={{
        headerStyle: { backgroundColor: '#0D0D0D' },
        headerTintColor: '#FFFFFF',
        headerShadowVisible: false,
      }}
    >
      <FavoritesStack.Screen
        name="FavoritesScreen"
        component={Favorites}
        options={{ headerShown: false }}
      />
      <FavoritesStack.Screen
        name="MovieDetail"
        component={MovieDetail}
        options={{ title: '', headerTransparent: true }}
      />
    </FavoritesStack.Navigator>
  );
}

export default FavoritesStackNavigation;
