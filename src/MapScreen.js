import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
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
  const [message, setMessage] = useState(loadingMessage);

  function loadSpots() {
    return supabase.from('spots').select('*').then(({ data, error }) => {
      if (error) {
        setMessage('Kunne ikke hente spots: ' + error.message);
        return;
      }

      const markers = data.filter(({ latitude, longitude }) =>
        Number.isFinite(latitude) && Math.abs(latitude) <= 90 &&
        Number.isFinite(longitude) && Math.abs(longitude) <= 180
      );
      setSpots(markers);
      setMessage(markers.length ? '' : 'Der er endnu ingen spots på kortet.');
    });
  }

  useEffect(() => {
    if (supabase) loadSpots();
  }, []);

  function refreshMap() {
    setMessage(loadingMessage);
    loadSpots();
  }

  const status = supabase ? message : 'Tilføj Supabase-oplysningerne i .env.local.';

  return (
    <View style={styles.screen}>
      {status ? <Text style={styles.message} accessibilityLiveRegion="polite">{status}</Text> : null}
      <Button title="Opdater kort" onPress={refreshMap} disabled={!supabase || message === loadingMessage} />
      <MapView style={styles.screen} initialRegion={copenhagen}>
        {spots.map((spot) => (
          <Marker
            key={spot.id}
            coordinate={{ latitude: spot.latitude, longitude: spot.longitude }}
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
