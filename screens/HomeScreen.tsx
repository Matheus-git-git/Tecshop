import React from "react";
import { View, Text, Image, StyleSheet, Dimensions, ScrollView } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { produtos } from "../data/products";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Título principal */}
      <Text style={styles.title}>📱 Bem-vindo à Techshop!</Text>
      <Text style={styles.subtitle}>
        Explore os celulares mais potentes e modernos do mercado!
      </Text>

      {/* Carrossel de produtos */}
      <Carousel
        width={width * 0.9}
        height={330}
        data={produtos}
        autoPlay
        loop
        scrollAnimationDuration={1200}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.imagem} style={styles.image} resizeMode="cover" />
            <View style={styles.cardTextContainer}>
              <Text style={styles.cardTitle}>{item.nome}</Text>
              <Text style={styles.cardPrice}>{item.preco}</Text>
            </View>
          </View>
        )}
      />

      {/* Seção de destaque */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌟 Destaques da Semana</Text>
        <Text style={styles.sectionText}>
          Aproveite ofertas exclusivas em smartphones selecionados!
        </Text>
      </View>

      {/* Benefícios */}
      <View style={styles.benefits}>
        <Text style={styles.benefit}>🚀 Entrega rápida em todo o Brasil</Text>
        <Text style={styles.benefit}>💳 Parcelamento em até 12x sem juros</Text>
        <Text style={styles.benefit}>🛡️ Garantia de 1 ano em todos os produtos</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: "center",
    backgroundColor: "#f9fafc",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1e90ff",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  card: {
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 250,
  },
  cardTextContainer: {
    padding: 10,
    backgroundColor: "#fff",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  cardPrice: {
    fontSize: 16,
    color: "#1e90ff",
    marginTop: 4,
  },
  section: {
    marginTop: 30,
    paddingHorizontal: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  sectionText: {
    fontSize: 15,
    color: "#555",
    marginTop: 8,
  },
  benefits: {
    marginTop: 30,
    backgroundColor: "#e6f2ff",
    borderRadius: 10,
    padding: 15,
    width: width * 0.9,
  },
  benefit: {
    fontSize: 15,
    marginVertical: 5,
    color: "#1e90ff",
    fontWeight: "500",
  },
});
