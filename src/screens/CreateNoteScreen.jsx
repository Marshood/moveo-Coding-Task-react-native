import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../store';
import { addNote } from '../store/notesSlice';
import { requestLocationPermission, getCurrentLocation } from '../utils/location';
import { createNote } from '../database/db';

export default function CreateNoteScreen({ navigation }) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [titleError, setTitleError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('error');

  useEffect(() => {
    fetchLocation();
  }, []);

  const fetchLocation = async () => {
    try {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        setLocationStatus('error');
        return;
      }
      const location = await getCurrentLocation();
      setCurrentLocation(location);
      setLocationStatus('success');
    } catch {
      setLocationStatus('error');
    }
  };

  const handleSave = async () => {
    setTitleError('');

    if (!title.trim()) {
      setTitleError('Title is required.');
      Alert.alert('Missing title', 'Please enter a title before saving.');
      return;
    }

    if (!user) {
      Alert.alert('Authentication error', 'Please log in again.');
      return;
    }

    try {
      setIsSaving(true);

      const note = await createNote({
        userId: user.id,
        title: title.trim(),
        content: content.trim(),
        latitude: currentLocation?.latitude ?? null,
        longitude: currentLocation?.longitude ?? null,
      });

      dispatch(addNote(note));
      setTitle('');
      setContent('');
      navigation.navigate('Notes');
    } catch (error) {
      Alert.alert('Error', error?.message ?? 'An error occurred while saving the note. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create New Note</Text>

      <TextInput
        placeholder="Title *"
        value={title}
        onChangeText={text => {
          setTitle(text);
          if (text.trim()) setTitleError('');
        }}
        style={[styles.input, titleError ? styles.inputError : null]}
      />
      {titleError ? <Text style={styles.errorText}>{titleError}</Text> : null}

      <TextInput
        placeholder="Content"
        value={content}
        onChangeText={setContent}
        multiline
        style={[styles.input, styles.textArea]}
      />

      <View style={styles.locationRow}>
        <Text style={[styles.locationText, { color: locationStatus === 'success' ? 'green' : 'red' }]}>
          📍 {locationStatus === 'success'
            ? `${currentLocation.latitude.toFixed(4)}, ${currentLocation.longitude.toFixed(4)}`
            : 'Location unavailable'}
        </Text>
        {locationStatus === 'error' && (
          <Pressable onPress={fetchLocation}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        )}
      </View>

      <Pressable
        onPress={handleSave}
        disabled={isSaving}
        style={[styles.button, isSaving ? styles.buttonDisabled : null]}>
        {isSaving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Save Note</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    backgroundColor: 'white',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: 'lightgrey',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 13,
  },
  textArea: {
    height: 130,
    textAlignVertical: 'top',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationText: {
    fontSize: 13,
    flex: 1,
  },
  retryText: {
    color: 'blue',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
  },
  button: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});
