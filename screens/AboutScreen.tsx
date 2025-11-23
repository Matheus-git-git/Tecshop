import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre a LuYra TechShop</Text>
      <Text style={styles.text}>
        A LuYra TechShop é uma loja especializada em smartphones de última geração.
        Nosso objetivo é conectar você às maiores inovações do mercado móvel, 
        com qualidade, confiança e o melhor atendimento.
      </Text>
      <Text style={styles.text}>
        💬 Desenvolvido com React Native e Expo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1e90ff",
  },
  text: {
    fontSize: 16,
    color: "#333",
    marginBottom: 10,
    textAlign: "justify",
  },
});
