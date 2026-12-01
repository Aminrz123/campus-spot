import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MapScreen from './src/MapScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function DetailScreen({ route }) {
  const { spot } = route.params;
  return (
    <View style={styles.detail}>
      <Text>{spot.title || 'Spot'}</Text>
      {!!spot.hours && <Text>Åbningstider: {spot.hours}</Text>}
    </View>
  );
}

function AddSpotScreen() {
  return <Text>Her kan du oprette et spot</Text>;
}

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

const styles = StyleSheet.create({
  detail: { padding: 16, gap: 8 },
});
