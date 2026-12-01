import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tabs = createBottomTabNavigator();

function MapScreen() {
  return <Text>Kort over studiesteder</Text>;
}

function AddSpotScreen() {
  return <Text>Her kan du oprette et spot</Text>;
}

export default function App() {
  return (
    <NavigationContainer>
      <Tabs.Navigator>
        <Tabs.Screen name="Kort" component={MapScreen} />
        <Tabs.Screen name="Opret spot" component={AddSpotScreen} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
