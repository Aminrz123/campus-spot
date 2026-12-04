import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MapScreen from './src/MapScreen';
import AddSpotScreen from './src/AddSpotScreen';
import DetailScreen from './src/DetailScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function CampusTabs() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="Kort" component={MapScreen} />
      <Tabs.Screen name="Opret spot" component={AddSpotScreen} />
    </Tabs.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Campus Spot" component={CampusTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detaljer" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
