import AsyncStorage from '@react-native-async-storage/async-storage';
import {OtpStore, OtpValidationResult} from '../types/auth';

const STORAGE_KEY = 'OTP_STORE';

/*** Get OTP store from AsyncStorage */
const getStore = async (): Promise<OtpStore> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    if (data) {
      return JSON.parse(data);
    }

    return {};
  } catch (error) {
    console.error('Error reading OTP store:', error);
    return {};
  }
};

/*** Save OTP store to AsyncStorage */
const saveStore = async (store: OtpStore): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (error) {
    console.error('Error saving OTP store:', error);
  }
};

/*** Generate OTP and store it */
export const generateOtp = async (email: string): Promise<string> => {
  try {
    const store = await getStore();

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    const expiryTime = Date.now() + 60 * 1000; //

    store[email] = {
      otp: newOtp,
      expiry: expiryTime,
      attempts: 0,
    };

    await saveStore(store);
    //
    console.log('\n==============================');
    console.log('OTP GENERATED');
    console.log('Email:', email);
    console.log('OTP:', newOtp);
    console.log(
      'Expires in:',
      Math.floor((expiryTime - Date.now()) / 1000),
      'seconds',
    );
    console.log('==============================\n');

    return newOtp;
  } catch (error) {
    console.error('Error generating OTP:', error);
    return '';
  }
};

/** * Validate OTP entered by user */
export const validateOtp = async (
  email: string,
  enteredOtp: string,
): Promise<OtpValidationResult> => {
  try {
    const store = await getStore();

    const record = store[email];

    if (!record) {
      console.log('No OTP found for:', email);
      return {success: false, message: 'No OTP generated'};
    }

    // Check expiry
    if (Date.now() > record.expiry) {
      console.log('OTP expired for:', email);
      return {success: false, message: 'OTP expired'};
    }

    // Check max attempts
    if (record.attempts >= 3) {
      console.log('Max attempts exceeded for:', email);
      return {success: false, message: 'Maximum attempts exceeded'};
    }

    // Check incorrect OTP
    if (enteredOtp !== record.otp) {
      record.attempts += 1;

      await saveStore(store);

      console.log('Incorrect OTP attempt', record.attempts, 'for:', email);

      return {success: false, message: 'Incorrect OTP'};
    }

    // Success case
    console.log('OTP VERIFIED SUCCESSFULLY for:', email);

    // Remove OTP after success
    delete store[email];

    await saveStore(store);

    return {success: true};
  } catch (error) {
    console.error('Error validating OTP:', error);
    return {success: false, message: 'Validation failed'};
  }
};
