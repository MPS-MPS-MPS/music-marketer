import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AIToolsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Tools</Text>
      <Text style={styles.description}>
        AI-powered tools for music marketing will be available here.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default AIToolsScreen;
