import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator, Alert, Image, ScrollView } from "react-native";
import { getAllProdutos, addProduto, updateProduto, deleteProduto 
} from "../services/adminProductsApi";

export default function AdminProducts() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Campos do formulário
  const [idEditando, setIdEditando] = useState<number | null>(null);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  // ----------- CARREGAR PRODUTOS -----------
  async function carregar() {
    try {
      setLoading(true);
      const lista = await getAllProdutos();
      setProdutos(lista);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os produtos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  // ----------- CRIAR / EDITAR PRODUTO -----------
  async function salvar() {
    if (!nome || !preco) {
      return Alert.alert("Atenção", "Nome e preço são obrigatórios");
    }

    const novoProduto = {
      nome,
      preco,
      descricao,
      imagem,
    };

    try {
      if (idEditando) {
        // atualizar
        await updateProduto(idEditando, novoProduto);
      } else {
        // criar novo
        await addProduto(novoProduto);
      }

      limparFormulario();
      carregar();
    } catch (e) {
      Alert.alert("Erro", "Falha ao salvar o produto");
    }
  }

  // ----------- EXCLUIR PRODUTO -----------
  function confirmarExclusao(id: number) {
    Alert.alert("Confirmar", "Deseja excluir esse produto?", [
      { text: "Cancelar" },
      { 
        text: "Excluir", 
        style: "destructive",
        onPress: async () => {
          await deleteProduto(id);
          carregar();
        }
      }
    ]);
  }

  // ----------- EDITAR PRODUTO -----------
  function editar(item: any) {
    setIdEditando(item.id);
    setNome(item.nome);
    setPreco(String(item.preco));
    setDescricao(item.descricao ?? "");
    setImagem(item.imagem ?? "");
  }

  // limpar campos
  function limparFormulario() {
    setIdEditando(null);
    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
  }

  return (
    <ScrollView style={styles.container}>

      {/* FORMULÁRIO */}
      <View style={styles.form}>
        <Text style={styles.title}>Gestão de Produtos</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          style={styles.input}
          placeholder="Preço"
          value={preco}
          keyboardType="numeric"
          onChangeText={setPreco}
        />

        <TextInput
          style={styles.input}
          placeholder="Descrição"
          value={descricao}
          onChangeText={setDescricao}
        />

        <TextInput
          style={styles.input}
          placeholder="URL da Imagem"
          value={imagem}
          onChangeText={setImagem}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={salvar}>
          <Text style={styles.saveText}>
            {idEditando ? "Atualizar Produto" : "Adicionar Produto"}
          </Text>
        </TouchableOpacity>

        {idEditando && (
          <TouchableOpacity style={styles.cancelBtn} onPress={limparFormulario}>
            <Text style={styles.cancelText}>Cancelar edição</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* LISTA DE PRODUTOS */}
      {loading ? (
        <ActivityIndicator size="large" color="#1e90ff" />
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {item.imagem ? (
                <Image source={{ uri: item.imagem }} style={styles.image} />
              ) : null}

              <View style={{ flex: 1 }}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.preco}>R$ {item.preco}</Text>
                <Text style={styles.descricao}>{item.descricao}</Text>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity onPress={() => editar(item)}>
                  <Text style={styles.edit}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => confirmarExclusao(item.id)}>
                  <Text style={styles.delete}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#f5f5f5", flex: 1 },
  form: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: "#1e90ff",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveText: { color: "#fff", fontWeight: "bold" },
  cancelBtn: {
    padding: 10,
    marginTop: 8,
    borderRadius: 10,
    backgroundColor: "#ccc",
    alignItems: "center",
  },
  cancelText: { fontWeight: "bold" },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  image: { width: 70, height: 70, borderRadius: 10, marginRight: 10 },
  nome: { fontSize: 16, fontWeight: "bold" },
  preco: { color: "#1e90ff", marginBottom: 5 },
  descricao: { color: "#555" },
  actions: { justifyContent: "space-between" },
  edit: { color: "green", fontWeight: "bold", marginBottom: 10 },
  delete: { color: "red", fontWeight: "bold" },
});
