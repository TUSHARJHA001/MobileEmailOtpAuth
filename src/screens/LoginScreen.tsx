import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {generateOtp} from '../services/otpManager';
import {logEvent} from '../services/analytics';
import {RootStackParamList} from '../types/auth';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export default function LoginScreen({navigation}: Props) {
  const [email, setEmail] = useState<string>('');
  const [debugOtp, setDebugOtp] = useState<string>('');

  const handleSendOtp = async () => {
    if (!email) return;

    const otp = await generateOtp(email);
    setDebugOtp(otp);

    logEvent('OTP_GENERATED', {email});

    navigation.navigate('Otp', {email});
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Email Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
      />

      <Button title="Send OTP" onPress={handleSendOtp} />

      {debugOtp !== '' && (
        <Text style={styles.debug}>Demo OTP: {debugOtp}</Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#171616',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    marginVertical: 15,
    padding: 12,
    color: '#171616',
    borderColor: '#171616',
    backgroundColor: '#ffffff',
  },
  debug: {
    marginTop: 10,
    color: '#171616',
  },
});
