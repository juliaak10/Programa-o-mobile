import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.nome}>Gabriely</Text>
      <Text>Idade: 17 anos</Text>
      <Text>Cidade: Cascavel</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#eeeeee',
    padding: 20,
  },
  nome: {
    color: 'blue',
  },
});
