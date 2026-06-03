import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../../screens/Home';
import MovieDetail from '../../screens/MovieDetail';
import Search from '../../screens/Search';

const HomeStack = createNativeStackNavigator();

function HomeStackNavigation() {
  return (
    <HomeStack.Navigator
      initialRouteName="Inicio"
      screenOptions={{
        headerStyle: { backgroundColor: '#0D0D0D' },
        headerTintColor: '#FFFFFF',
        headerShadowVisible: false,
      }}
    >
      <HomeStack.Screen name="Inicio" component={Home} options={{ headerShown: false }} />
      <HomeStack.Screen
        name="MovieDetail"
        component={MovieDetail}
        options={{ title: '', headerTransparent: true }}
      />
      <HomeStack.Screen
        name="Search"
        component={Search}
        options={{ headerShown: false }}
      />
    </HomeStack.Navigator>
  );
}

export default HomeStackNavigation;
