import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { CartContext } from "../contexts/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + parseFloat(item.preco.replace("R$ ", "").replace(",", ".")), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu Carrinho</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>{item.preco}</Text>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Text style={styles.remover}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>Total: R$ {total.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  item: {
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
  },
  nome: { fontSize: 16 },
  preco: { color: "#1e90ff", fontWeight: "bold" },
  remover: { color: "red", marginTop: 5 },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
    color: "#1e90ff",
  },
});
