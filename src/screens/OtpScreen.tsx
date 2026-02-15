import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {validateOtp, generateOtp} from '../services/otpManager';
import {logEvent} from '../services/analytics';
import {RootStackParamList} from '../types/auth';

type Props = NativeStackScreenProps<RootStackParamList, 'Otp'>;

export default function OtpScreen({route, navigation}: Props) {
  const {email} = route.params;
  const [otp, setOtp] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleVerify = async () => {
    if (!otp) {
      Alert.alert('Please enter OTP');
      return;
    }

    setLoading(true);
    const result = await validateOtp(email, otp);
    setLoading(false);

    if (result.success) {
      logEvent('OTP_VERIFIED', {email});
      navigation.replace('Session');
    } else {
      if (result.message === 'OTP expired') {
        logEvent('OTP_EXPIRED', {email});
      } else if (result.message === 'Maximum attempts exceeded') {
        logEvent('OTP_MAX_ATTEMPTS', {email});
      } else {
        logEvent('OTP_FAILED', {email});
      }

      Alert.alert(result.message || 'Error');
    }
  };

  const handleResend = async () => {
    await generateOtp(email);
    logEvent('OTP_RESENT', {email});
    Alert.alert('New OTP generated');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>

      <Text style={styles.subtitle}>OTP sent to</Text>

      <Text style={styles.email}>{email}</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={6}
        placeholder="Enter 6-digit OTP"
        placeholderTextColor="#777"
        value={otp}
        onChangeText={setOtp}
      />

      <TouchableOpacity
        style={styles.verifyButton}
        onPress={handleVerify}
        disabled={loading}>
        <Text style={styles.verifyText}>
          {loading ? 'Verifying...' : 'Verify OTP'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleResend}>
        <Text style={styles.resendText}>Resend OTP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#ffffff',
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },

  email: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginBottom: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 5,
  },

  verifyButton: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },

  verifyText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  resendText: {
    textAlign: 'center',
    color: '#000',
    fontWeight: '500',
  },
});
