type AnalyticsPayload = {
  [key: string]: string | number | boolean;
};

export const logEvent = (
  eventName: string,
  payload?: AnalyticsPayload,
): void => {
  console.log('Analytics Event:', eventName, payload || {});
};
