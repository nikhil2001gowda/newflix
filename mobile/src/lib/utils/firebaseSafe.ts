// Safe, optional accessors for react-native-firebase modules.
// They return null when the native modules aren't available (e.g., google-services.json missing).
export const getAnalytics = (): any | null => null;

export const getCrashlytics = (): any | null => null;

export const isFirebaseNativeReady = (): boolean => false;
