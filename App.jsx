import { useEffect, useState } from 'react';
import { Alert, StatusBar, Text, TouchableOpacity, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { initDatabase } from './src/database/db';

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [dbError, setDbError] = useState(false);

  const setupDatabase = async () => {
    try {
      await initDatabase();
      setDbError(false);
    } catch (e) {
      setDbError(true);
      Alert.alert(
        'Storage Error',
        'The app could not access local storage. Your notes may not be saved. Please restart the app or free up device storage.',
      );
    }
  };

  useEffect(() => {
    setupDatabase();
  }, []);

  if (dbError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Storage Unavailable</Text>
        <Text style={styles.errorText}>
          Could not initialize local storage. Please free up device storage and try again.
        </Text>
        <TouchableOpacity style={styles.retryBtn} onPress={setupDatabase}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: 'white',
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: 'black',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 15,
    color: 'grey',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  retryBtn: {
    backgroundColor: 'blue',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 32,
  },
  retryText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
});
