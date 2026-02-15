import React, {useEffect} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import useSessionTimer from '../hooks/useSessionTimer';
import {logEvent} from '../services/analytics';
import {RootStackParamList} from '../types/auth';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Session'>;
};

export default function SessionScreen({navigation}: Props) {
  const {startTime, duration} = useSessionTimer();

  useEffect(() => {
    logEvent('SESSION_STARTED', {
      startTime: new Date(startTime).toISOString(),
    });

    return () => {
      logEvent('SESSION_ENDED', {
        duration: Math.floor((Date.now() - startTime) / 1000),
      });
    };
  }, [startTime]);

  const seconds = Math.floor(duration / 1000);

  const handleLogout = () => {
    logEvent('SESSION_ENDED', {
      duration: seconds,
    });
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text>Session Started At:</Text>
      <Text>{new Date(startTime).toLocaleTimeString()}</Text>

      <Text style={{marginTop: 20}}>Duration: {seconds} seconds</Text>

      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
