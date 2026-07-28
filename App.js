import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import EspañaScreen from './screens/EspañaScreen';
import AboutScreen from './screens/AboutScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>

        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        <Tab.Screen
          name="España"
          component={EspañaScreen}
        />

        <Tab.Screen
          name="Acerca"
          component={AboutScreen}
        />

      </Tab.Navigator>
    </NavigationContainer>
  );
}