import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Appbar } from 'react-native-paper';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Estudo de Caso Mobile" />
      </Appbar.Header>
      <View style={styles.content}>
        <Link href="/list" asChild>
          <Button
            mode="contained"
            style={styles.button}
          >
            Ver Produtos
          </Button>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  button: {
    marginVertical: 8,
    width: '80%',
  },
});