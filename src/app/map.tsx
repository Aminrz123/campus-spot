import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { LatLng, LongPressEvent, Marker } from 'react-native-maps';

import { supabase } from '@/supabase';

// Én række fra Supabase-tabellen "markers"
type MarkerRow = {
  id: number;
  titel: string;
  latitude: number;
  longitude: number;
};

// Startområde: København
const COPENHAGEN = {
  latitude: 55.6761,
  longitude: 12.5683,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

// Hent alle gemte markers fra Supabase. Returnerer null, hvis noget går galt.
async function loadMarkers(): Promise<MarkerRow[] | null> {
  try {
    const { data, error } = await supabase
      .from('markers')
      .select('id, titel, latitude, longitude');
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    console.error('Kunne ikke hente markers:', err);
    return null;
  }
}

export default function MapScreen() {
  const [markers, setMarkers] = useState<MarkerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Hent markers og opdatér skærmen, når svaret kommer
  function fetchMarkers() {
    loadMarkers().then((rows) => {
      if (rows === null) {
        setError('Kunne ikke hente markers fra Supabase.');
      } else {
        setMarkers(rows);
      }
      setLoading(false);
    });
  }

  // Kør én gang, når skærmen åbnes
  useEffect(() => {
    fetchMarkers();
  }, []);

  // Gem en ny marker i Supabase og vis den på kortet
  async function addMarker(coordinate: LatLng) {
    const newMarker = {
      titel: `Marker ${markers.length + 1}`,
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
    };
    try {
      const { data, error } = await supabase
        .from('markers')
        .insert(newMarker)
        .select('id, titel, latitude, longitude')
        .single();
      if (error) throw error;
      setMarkers((current) => [...current, data]);
    } catch (err) {
      console.error('Kunne ikke gemme marker:', err);
      Alert.alert('Fejl', 'Markeren kunne ikke gemmes i Supabase.');
    }
  }

  // "Prøv igen": nulstil fejl, vis loading og hent igen
  function handleRetry() {
    setError(null);
    setLoading(true);
    fetchMarkers();
  }

  function handleLongPress(event: LongPressEvent) {
    addMarker(event.nativeEvent.coordinate);
  }

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={COPENHAGEN} onLongPress={handleLongPress}>
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
            title={marker.titel}
          />
        ))}
      </MapView>

      {loading && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" />
          <Text style={styles.overlayText}>Henter markers…</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable onPress={handleRetry}>
            <Text style={styles.retryText}>Prøv igen</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    gap: 8,
  },
  overlayText: {
    fontSize: 16,
  },
  errorBox: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fdecea',
    gap: 6,
  },
  errorText: {
    color: '#b71c1c',
  },
  retryText: {
    color: '#0a58ca',
    fontWeight: '600',
  },
});
