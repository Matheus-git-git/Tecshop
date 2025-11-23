import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from "react-native";
import { CartContext } from "../contexts/CartContext";

export default function CartScreen() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  if (!cartItems.length) {
    return (
      <View style={styles.center}>
        <Text>O carrinho está vazio.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={cartItems}
      keyExtractor={(item, index) => `${item.id}-${index}`} // ✅ chave única
      renderItem={({ item, index }) => (
        <View style={styles.item}>
          <Image source={item.imagem} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>{item.preco}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => removeFromCart(index)} // remove pelo index
            >
              <Text style={styles.buttonText}>Remover</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },
  preco: {
    fontSize: 14,
    color: "#1e90ff",
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#ff4d4d",
    padding: 6,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
