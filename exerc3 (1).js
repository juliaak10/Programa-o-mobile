import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const produtos = [
  { nome: 'Teclado', preco: 120.00 },
  { nome: 'Mouse', preco: 60.00 },
  { nome: 'Monitor', preco: 900.00 }
];

function CartaoProduto({ nome, preco }) {
  return (
    <View style={styles.cartao}>
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.preco}>
        R$ {preco.toFixed(2)}
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      {produtos.map((p) => (
        <CartaoProduto
          key={p.nome}
          nome={p.nome}
          preco={p.preco}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  cartao: {
    backgroundColor: '#eeeeee',
    padding: 15,
    marginBottom: 10,
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  preco: {
    fontSize: 16,
    color: 'green',
  },
});
