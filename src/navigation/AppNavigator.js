// src/navigation/AppNavigator.js
import React from 'react';
import { useAuth } from '../auth/AuthContext';
import AuthNavigator from './AuthNavigator';
import MainTabs from './MainTabs';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

export default function AppNavigator() {
  const { token, loading } = useAuth();

  console.log('AppNavigator - token:', token, 'loading:', loading);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return token ? <MainTabs /> : <AuthNavigator />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
