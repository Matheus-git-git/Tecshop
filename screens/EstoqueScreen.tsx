import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { supabase } from '../lib/supabase';


export default function EstoqueScreen({ navigation }) {
const [produtos, setProdutos] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
buscarProdutos();
}, []);


async function buscarProdutos() {
setLoading(true);


const { data, error } = await supabase
.from('celulares')
.select('*');


if (!error) setProdutos(data);
setLoading(false);
}


return (
<View style={styles.container}>
{loading ? (
<ActivityIndicator size="large" />
) : (
<FlatList
data={produtos}
keyExtractor={(item) => item.id.toString()}
renderItem={({ item }) => (
<TouchableOpacity
style={styles.card}
onPress={() => navigation.navigate('Produto', { produto: item })}
>
<Text style={styles.titulo}>{item.nome}</Text>
<Text style={styles.sub}>R$ {item.preco}</Text>
</TouchableOpacity>
)}
/>
)}
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 16 },
card: {
backgroundColor: '#eee',
padding: 16,
borderRadius: 12,
marginBottom: 10,
},
titulo: { fontSize: 18, fontWeight: 'bold' },
sub: { fontSize: 14, marginTop: 4 },
});