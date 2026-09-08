import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const produtos = [
  { nome: 'Teclado', preco: 120.00 },
  { nome: 'Mouse', preco: 60.00 },
  { nome: 'Monitor', preco: 900.00 }
];

export default function App() {
  return (
    <View style={styles.container}>
      {produtos.map((produto, index) => (
        <Text key={index}>
          {produto.nome} - R${produto.preco.toFixed(2)}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});
