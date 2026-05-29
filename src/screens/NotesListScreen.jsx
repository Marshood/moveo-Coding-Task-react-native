import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store';
import { removeNote, clearNotes } from '../store/notesSlice';
import { logout } from '../store/authSlice';
import { deleteNote } from '../database/db';

export default function NotesListScreen({ navigation }) {
  const dispatch = useAppDispatch();
  const notes = useAppSelector(state => state.notes.notes);

  const handleDelete = note => {
    Alert.alert('Delete Note', `Delete "${note.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteNote(note.id);
            dispatch(removeNote(note.id));
          } catch {
            Alert.alert('Error', 'Failed to delete the note.');
          }
        },
      },
    ]);
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearNotes());
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => navigation.navigate('NoteDetails', { note: item })}>
                <Text style={styles.details}>Details</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Tap "New Note" to create one.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 56,
    borderBottomWidth: 1,
    borderBottomColor: 'lightgrey',
  },
  title: { fontSize: 22, fontWeight: '700' },
  logout: { color: 'blue' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'lightgrey',
  },
  itemTitle: { fontSize: 16, flex: 1, marginRight: 12 },
  actions: { flexDirection: 'row', gap: 16 },
  details: { color: 'blue' },
  delete: { color: 'red' },
  empty: { textAlign: 'center', marginTop: 40, color: 'grey' },
});
