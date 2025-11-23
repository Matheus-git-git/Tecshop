import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

type Product = {
  id: string;
  nome: string;
  preco: string;
  imagem: string;
};

type Props = {
  produto: Product;
  onPress: () => void;
};

export default function ProductCard({ produto, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: produto.imagem }} style={styles.image} />
      <Text style={styles.name}>{produto.nome}</Text>
      <Text style={styles.price}>{produto.preco}</Text>
      <Text style={styles.link}>Ver Detalhes</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    width: 180,
    borderRadius: 12,
    marginRight: 15,
    padding: 10,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 10,
    resizeMode: "contain",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
  price: {
    fontSize: 14,
    color: "#007AFF",
    marginTop: 4,
  },
  link: {
    color: "#007AFF",
    marginTop: 6,
    fontWeight: "600",
  },
});
