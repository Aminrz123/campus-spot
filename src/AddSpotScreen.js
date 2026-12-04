import { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import * as Location from 'expo-location';
import { supabase } from './supabase';

export default function AddSpotScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [hours, setHours] = useState('');
  const [saving, setSaving] = useState(false);

  async function saveSpot() {
    if (title.trim() === '') {
      Alert.alert('Skriv et navn');
      return;
    }

    if (hours.trim() === '') {
      Alert.alert('Skriv åbningstider');
      return;
    }

    if (!supabase) {
      Alert.alert('Supabase mangler', 'Tilføj Supabase-oplysningerne i .env.local.');
      return;
    }

    setSaving(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.granted === false) {
        Alert.alert('Du skal give adgang til placering');
        return;
      }

      const position = await Location.getCurrentPositionAsync();
      const { error } = await supabase.from('spots').insert({
        title: title.trim(),
        hours: hours.trim(),
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      if (error) {
        Alert.alert('Kunne ikke gemme spottet');
        return;
      }

      setTitle('');
      setHours('');
      navigation.navigate('Kort');
    } catch (error) {
      Alert.alert('Der opstod en fejl', error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
      <Text>Navn</Text>
      <TextInput accessibilityLabel="Navn" style={styles.input} value={title} onChangeText={setTitle} editable={!saving} />
      <Text>Åbningstider</Text>
      <TextInput accessibilityLabel="Åbningstider" style={styles.input} value={hours} onChangeText={setHours} editable={!saving} />

      <Button
        title={saving ? 'Gemmer …' : 'Gem spot med min placering'}
        onPress={saveSpot}
        disabled={saving}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16, gap: 12 },
  input: { borderWidth: 1, padding: 8 },
});
