import Constants from 'expo-constants';

const getApiUrl = () => {
  // For development
  const debuggerHost = Constants.expoConfig?.hostUri;
  
  if (debuggerHost) {
    // Extract IP address from debuggerHost (format: "192.168.x.x:8081")
    const host = debuggerHost.split(':')[0];
    return `http://${host}:3000/api`;
  }
  
  // Default fallback
  return 'http://localhost:3000/api';
};

export const API_URL = getApiUrl();

export const config = {
  apiUrl: API_URL,
  timeout: 10000,
};
