// Navigation types
export type RootStackParamList = {
  Login: undefined;
  Otp: {email: string};
  Session: undefined;
};

// OTP storage record
export type OtpRecord = {
  otp: string;
  expiry: number;
  attempts: number;
};

// OTP store structure
export type OtpStore = {
  [email: string]: OtpRecord;
};

// OTP validation response
export type OtpValidationResult = {
  success: boolean;
  message?: string;
};
