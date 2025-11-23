import React, { useState, useEffect, useContext } from "react";
import { View, FlatList, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from "react-native";
import { Card, Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CartContext } from "../contexts/CartContext";
import { RootStackParamList } from "../App";
import { fetchProdutos } from "../services/localApi"; 

type ProductsScreenProp = NativeStackNavigationProp<RootStackParamList, "Products">;

export default function Products() {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigation = useNavigation<ProductsScreenProp>();

  useEffect(() => {
    fetchProdutos()
      .then((data) => setProdutos(data))
      .catch(() => console.log("Erro ao carregar produtos"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1e90ff" />
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => navigation.navigate("ProductDetails", { produto: item })}>
      <Card style={styles.card}>
        <Card.Cover source={item.imagem} />
        <Card.Content>
          <Text style={styles.nome}>{item.nome}</Text>
          <Text style={styles.preco}>{item.preco}</Text>
        </Card.Content>
        <Card.Actions>
          <Button
            mode="contained"
            buttonColor="#1e90ff"
            onPress={() => addToCart(item)}
          >
            Adicionar ao Carrinho
          </Button>
        </Card.Actions>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  card: {
    marginBottom: 15,
    borderRadius: 10,
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },
  preco: {
    fontSize: 16,
    color: "#1e90ff",
    marginBottom: 10,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
