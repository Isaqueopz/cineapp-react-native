import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStackNavigation from '../HomeStackNavigation';
import FavoritesStackNavigation from '../FavoritesStackNavigation';
import Tickets from '../../screens/Tickets';
import Tabbar from './Tabbar';

const TabStack = createBottomTabNavigator();

function TabStackNavigation() {
  return (
    <TabStack.Navigator
      tabBar={Tabbar}
      screenOptions={{ headerShown: false }}
    >
      <TabStack.Screen name="HomeStack" component={HomeStackNavigation} />
      <TabStack.Screen name="Tickets" component={Tickets} />
      <TabStack.Screen name="Favorites" component={FavoritesStackNavigation} />
    </TabStack.Navigator>
  );
}

export default TabStackNavigation;
