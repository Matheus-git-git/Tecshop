import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from "react-native";
import { CartContext } from "../contexts/CartContext";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "ProductDetails">;

export default function ProductDetails({ route }: Props) {
  const { produto } = route.params;
  const { addToCart } = useContext(CartContext);

  if (!produto) {
    return (
      <View style={styles.center}>
        <Text>Produto não encontrado.</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(produto);
    Alert.alert("Sucesso!", `${produto.nome} adicionado ao carrinho.`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={produto.imagem} style={styles.image} resizeMode="contain" />

      <Text style={styles.nome}>{produto.nome}</Text>
      <Text style={styles.preco}>{produto.preco}</Text>

      <Text style={styles.descricao}>
        Descrição detalhada do produto. Aqui você pode colocar informações técnicas, funcionalidades e destaques do aparelho.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
        <Text style={styles.buttonText}>Adicionar ao Carrinho 🛒</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f4f4f4",
    alignItems: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 300,
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  nome: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  preco: {
    fontSize: 20,
    color: "#1e90ff",
    marginBottom: 15,
    textAlign: "center",
  },
  descricao: {
    fontSize: 16,
    textAlign: "justify",
    marginBottom: 25,
  },
  button: {
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
