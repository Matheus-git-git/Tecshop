import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MidiaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>📸 Aqui você poderá ver vídeos e imagens da loja!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, textAlign: "center" },
});
