import { Alert, Button, ScrollView, StyleSheet, Text } from 'react-native';
import { supabase } from './supabase';

export default function DetailScreen({ route, navigation }) {
  const { spot } = route.params;

  // Sletter spottet fra Supabase
  async function deleteSpot() {
    const { data, error } = await supabase
      .from('spots')
      .delete()
      .eq('id', spot.id)
      .select('id');

    if (error) {
      Alert.alert('Fejl', 'Kunne ikke slette spottet');
      return;
    }

    if (data.length === 0) {
      Alert.alert('Fejl', 'Spottet blev ikke slettet');
      return;
    }

    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>{spot.title}</Text>
      <Text>Åbningstider</Text>
      <Text>{spot.hours}</Text>

      {!spot.is_fixed && (
        <Button
          title="Slet spot"
          onPress={deleteSpot}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  title: { fontSize: 20 },
});
