import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator, Image } from 'react-native';
import { Appbar, Title, Paragraph, Button } from 'react-native-paper';
import { useNavigation, useLocalSearchParams } from 'expo-router';
import axios from 'axios';

interface Produto {
  id: number;
  nome: string;
  preco: string;
  descricao: string;
  imagem: string;
}

export default function Detalhes() {
  const navigation = useNavigation();
  const { id } = useLocalSearchParams();
  
  const [produto, setProduto] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function fetchProduto() {
      try {
        const response = await axios.get(`https://proweb.leoproti.com.br/produtos/${id}`);
        setProduto(response.data);
      } catch (error) {
        console.error("Erro ao buscar produto:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduto();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title="Carregando..." />
        </Appbar.Header>
        <ActivityIndicator size="large" style={styles.loader} />
      </View>
    );
  }

  if (!produto) {
    return (
      <View style={styles.container}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title="Erro" />
        </Appbar.Header>
        <View style={styles.content}>
          <Title>Produto não encontrado.</Title>
          <Button onPress={() => navigation.goBack()}>Voltar</Button>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={produto.nome} />
      </Appbar.Header>
      <ScrollView>
        <Image source={{ uri: produto.imagem }} style={styles.image} />
        <View style={styles.content}>
          <Title>{produto.nome}</Title>
          <Paragraph style={styles.price}>
            R$ {parseFloat(produto.preco).toFixed(2)}
          </Paragraph>
          <Paragraph style={styles.description}>
            {produto.descricao}
          </Paragraph>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});