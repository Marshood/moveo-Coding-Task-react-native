import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { login } from '../store/authSlice';
import { setNotes } from '../store/notesSlice';
import { useAppDispatch } from '../store';
import { registerUser } from '../database/db';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_]{2,30}$/;

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const dispatch = useAppDispatch();

  const clearError = field => setErrors(e => ({ ...e, [field]: undefined }));

  const validate = () => {
    const next = {};
    let isValid = true;

    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      next.username = 'Username is required.';
      isValid = false;
    } else if (!USERNAME_REGEX.test(trimmedUsername)) {
      next.username = 'Username must be 2–30 characters (letters, numbers, underscores).';
      isValid = false;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      next.email = 'Email is required.';
      isValid = false;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!password) {
      next.password = 'Password is required.';
      isValid = false;
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
      isValid = false;
    } else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      next.password = 'Password must contain at least one letter and one number.';
      isValid = false;
    }

    if (!confirmPassword) {
      next.confirmPassword = 'Please confirm your password.';
      isValid = false;
    } else if (password !== confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
      isValid = false;
    }

    setErrors(next);
    return isValid;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    try {
      const user = await registerUser({
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password,
      });
      dispatch(setNotes([]));
      dispatch(login(user));
    } catch (e) {
      Alert.alert('Registration Failed', e?.message ?? 'Registration failed. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join us to start taking notes</Text>

            <Text style={styles.label}>Username</Text>
            <TextInput
              style={[styles.input, errors.username ? styles.inputError : null]}
              placeholder="your_username"
              placeholderTextColor="grey"
              value={username}
              onChangeText={t => { 
                setUsername(t); 
                clearError('username'); }}
              autoCapitalize="none"
              returnKeyType="next"
            />
            {errors.username ? <Text style={styles.errorText}>{errors.username}</Text> : null}

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email ? styles.inputError : null]}
              placeholder="you@example.com"
              placeholderTextColor="grey"
              value={email}
              onChangeText={t => { 
                setEmail(t); 
                clearError('email'); }}
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType="next"
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[styles.input, errors.password ? styles.inputError : null]}
              placeholder="Min 6 chars, letters + numbers"
              placeholderTextColor="grey"
              value={password}
              onChangeText={t => { 
                setPassword(t); 
                clearError('password'); }}
              secureTextEntry
              returnKeyType="next"
            />
            {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={[styles.input, errors.confirmPassword ? styles.inputError : null]}
              placeholder="Re-enter your password"
              placeholderTextColor="grey"
              value={confirmPassword}
              onChangeText={t => {
                setConfirmPassword(t); 
                clearError('confirmPassword'); }}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleRegister}
            />
            {errors.confirmPassword ? (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            ) : null}

            <TouchableOpacity style={styles.button} onPress={handleRegister} activeOpacity={0.85}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>
                Already have an account? Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: 'black',
  },
  subtitle: {
    fontSize: 15,
    color: 'grey',
    marginBottom: 28,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: 'grey',
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    borderWidth: 1.5,
    borderColor: 'lightgrey',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
    fontSize: 15,
    color: 'black',
    backgroundColor: 'white',
    marginBottom: 4,
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    marginBottom: 10,
    marginLeft: 4,
  },
  button: {
    backgroundColor: 'blue',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  link: {
    textAlign: 'center',
    color: 'grey',
    fontSize: 14,
  },
});
