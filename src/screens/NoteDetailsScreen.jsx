import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function NoteDetailsScreen({ route, navigation }) {
  const { note } = route.params;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Title</Text>
      <Text style={styles.value}>{note.title}</Text>

      <Text style={styles.label}>Content</Text>
      <Text style={styles.value}>{note.content || '—'}</Text>

      <Text style={styles.label}>Created</Text>
      <Text style={styles.value}>{new Date(note.createdAt).toLocaleString()}</Text>

      <Text style={styles.label}>Location</Text>
      {note.latitude != null ? (
        <>
          <Text style={styles.value}>
            {note.latitude.toFixed(5)}, {note.longitude.toFixed(5)}
          </Text>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: note.latitude,
              longitude: note.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}>
            <Marker
              coordinate={{ latitude: note.latitude, longitude: note.longitude }}
              title={note.title}
            />
          </MapView>
        </>
      ) : (
        <Text style={styles.value}>No location available</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 16 },
  back: { color: 'blue', fontSize: 16, marginTop: 40, marginBottom: 20 },
  label: { fontSize: 12, color: 'grey', marginTop: 16, marginBottom: 4 },
  value: { fontSize: 16, color: 'black' },
  map: { width: '100%', height: 200, marginTop: 12, borderRadius: 10 },
});
