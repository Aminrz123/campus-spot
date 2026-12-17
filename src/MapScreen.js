import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { supabase } from './supabase';

const copenhagen = {
  latitude: 55.68,
  longitude: 12.57,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

const loadingMessage = 'Henter spots …';

export default function MapScreen({ navigation }) {
  const [spots, setSpots] = useState([]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState(
    supabase ? loadingMessage : 'Tilføj Supabase-oplysningerne i .env.local.'
  );

  // Henter spots fra Supabase
  async function loadSpots() {
    const { data, error } = await supabase
      .from('spots')
      .select('*');

    if (error) {
      setMessage('Kunne ikke hente spots: ' + error.message);
      return;
    }

    const markers = data.filter((spot) => {
      const latitude = spot.latitude;
      const longitude = spot.longitude;

      const validLatitude = Number.isFinite(latitude) && latitude >= -90 && latitude <= 90;
      const validLongitude = Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;

      if (validLatitude && validLongitude) {
        return true;
      }

      return false;
    });

    setSpots(markers);

    if (markers.length === 0) {
      setMessage('Der er endnu ingen spots på kortet.');
    } else {
      setMessage('');
    }
  }

  // Henter spots første gang og igen, når brugeren vender tilbage til kortet.
  useEffect(() => {
    if (!supabase) return;
    loadSpots();
    return navigation.addListener('focus', refreshMap);
  }, [navigation]);

  function refreshMap() {
    setMessage(loadingMessage);
    loadSpots();
  }

  const isLoading = message === loadingMessage;

  return (
    <View style={styles.screen}>
      {message && (
        <Text style={styles.message} accessibilityLiveRegion="polite">
          {message}
        </Text>
      )}

      <Button
        title="Opdater kort"
        onPress={refreshMap}
        disabled={!supabase || isLoading}
      />

      <TextInput
        style={styles.message}
        placeholder="Søg efter et studiested"
        accessibilityLabel="Søg efter et studiested"
        value={search}
        onChangeText={setSearch}
      />
      {search.trim() !== '' && spots
        .filter((spot) => (spot.title || '').toLowerCase().includes(search.trim().toLowerCase()))
        .map((spot) => (
          <Button
            key={spot.id}
            title={spot.title}
            onPress={() => navigation.navigate('Detaljer', { spot })}
          />
        ))}

      <MapView style={styles.screen} initialRegion={copenhagen}>
        {spots.map((spot) => (
          <Marker
            key={spot.id}
            coordinate={{
              latitude: spot.latitude,
              longitude: spot.longitude,
            }}
            title={spot.title || 'Spot'}
            onPress={() => navigation.navigate('Detaljer', { spot })}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  message: { padding: 12 },
});
