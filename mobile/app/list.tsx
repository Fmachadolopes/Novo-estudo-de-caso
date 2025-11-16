import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Appbar, Card, Title, Paragraph, Button } from 'react-native-paper';
import { useNavigation, useRouter } from 'expo-router';
import axios from 'axios';

interface Produto {
  id: number;
  nome: string;
  preco: string;
  imagem: string;
}

export default function HomeList() {
  const navigation = useNavigation();
  const router = useRouter();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProdutos() {
      try {
        const response = await axios.get('https://proweb.leoproti.com.br/produtos');
        setProdutos(response.data);
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProdutos();
  }, []);

  const handlePressProduto = (id: number) => {
    router.push(`/details/${id}`);
  };

  const renderItem = ({ item }: { item: Produto }) => (
    <Card style={styles.card} onPress={() => handlePressProduto(item.id)}>
      <Card.Cover source={{ uri: item.imagem }} />
      <Card.Content>
        <Title>{item.nome}</Title>
        <Paragraph>R$ {parseFloat(item.preco).toFixed(2)}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => handlePressProduto(item.id)}>Ver Detalhes</Button>
      </Card.Actions>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Produtos" />
      </Appbar.Header>

      {loading ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : (
        <FlatList
          data={produtos}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});