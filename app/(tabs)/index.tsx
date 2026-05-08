import React, { useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Gasto {
  id: string;
  descricao: string;
  valor: number;
}

export default function HomeScreen() {
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [erroDescricao, setErroDescricao] = useState('');
  const [erroValor, setErroValor] = useState('');

  const calcularTotal = () => {
    const total = gastos.reduce((soma, g) => soma + g.valor, 0);
    return total.toFixed(2);
  };

  function excluir(id: string) {
    const novaLista = gastos.filter(
      item => item.id !== id
    );

    setGastos(novaLista);
  }

  const salvarGasto = () => {
    let temErro = false;

    if (!descricao.trim()) {
      setErroDescricao('⚠️ Descrição obrigatória');
      temErro = true;
    } else {
      setErroDescricao('');
    }

    const valorNumerico = parseFloat(valor);

    if (!valor) {
      setErroValor('⚠️ Valor obrigatório');
      temErro = true;
    } else if (isNaN(valorNumerico) || valorNumerico <= 0) {
      setErroValor('⚠️ Valor inválido');
      temErro = true;
    } else {
      setErroValor('');
    }

    if (!temErro) {
      const novo: Gasto = {
        id: Date.now().toString(),
        descricao: descricao.trim(),
        valor: valorNumerico,
      };

      setGastos(prev => [...prev, novo]);

      setDescricao('');
      setValor('');
      setMostrarForm(false);
    }
  };

  const renderItem = ({ item }: { item: Gasto }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.descricao}>
          {item.descricao}
        </Text>

        <Text style={styles.valor}>
          R$ {item.valor.toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => excluir(item.id)}
      >
        <Text style={styles.deleteText}>
          🗑️
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (mostrarForm) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.header}>
          ➕ Adicionar Gasto
        </Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>
            📝 Descrição
          </Text>

          <TextInput
            style={[
              styles.input,
              erroDescricao ? styles.inputErro : null,
            ]}
            placeholder="Ex: Almoço"
            value={descricao}
            onChangeText={setDescricao}
          />

          {erroDescricao ? (
            <Text style={styles.erro}>
              {erroDescricao}
            </Text>
          ) : null}

          <Text style={styles.label}>
            💰 Valor
          </Text>

          <TextInput
            style={[
              styles.input,
              erroValor ? styles.inputErro : null,
            ]}
            placeholder="Ex: 25.90"
            keyboardType="numeric"
            value={valor}
            onChangeText={setValor}
          />

          {erroValor ? (
            <Text style={styles.erro}>
              {erroValor}
            </Text>
          ) : null}

          <TouchableOpacity
            style={styles.salvarButton}
            onPress={salvarGasto}
          >
            <Text style={styles.salvarButtonText}>
              Salvar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelarButton}
            onPress={() => setMostrarForm(false)}
          >
            <Text style={styles.cancelarButtonText}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.totalContainer}>
        <Text style={styles.totalLabel}>
          💰 Total Gasto
        </Text>

        <Text style={styles.totalValor}>
          R$ {calcularTotal()}
        </Text>
      </View>

      {gastos.length === 0 ? (
        <View style={styles.vazioContainer}>
          <Text style={styles.vazioEmoji}>
            📭
          </Text>

          <Text style={styles.vazioText}>
            Nenhum gasto registrado
          </Text>

          <Text style={styles.vazioSubtext}>
            Clique no botão + para adicionar
          </Text>
        </View>
      ) : (
        <FlatList
          data={gastos}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setMostrarForm(true)}
      >
        <Text style={styles.fabText}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
    color: '#e67e22',
  },

  totalContainer: {
    backgroundColor: '#2ecc71',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  totalLabel: {
    fontSize: 16,
    color: '#fff',
  },

  totalValor: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },

  lista: {
    padding: 16,
    paddingBottom: 100,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardContent: {
    flex: 1,
  },

  descricao: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  valor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginTop: 4,
  },

  deleteButton: {
    padding: 12,
    backgroundColor: '#fee',
    borderRadius: 8,
  },

  deleteText: {
    fontSize: 22,
  },

  vazioContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },

  vazioEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },

  vazioText: {
    fontSize: 18,
    color: '#999',
  },

  vazioSubtext: {
    fontSize: 14,
    color: '#bbb',
  },

  fab: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#2ecc71',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fabText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },

  formCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 24,
    borderRadius: 16,
  },

  label: {
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },

  inputErro: {
    borderColor: '#e74c3c',
    borderWidth: 2,
  },

  erro: {
    color: '#e74c3c',
    fontSize: 12,
    marginTop: 4,
  },

  salvarButton: {
    backgroundColor: '#2ecc71',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },

  salvarButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  cancelarButton: {
    backgroundColor: '#ecf0f1',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },

  cancelarButtonText: {
    color: '#7f8c8d',
    fontSize: 16,
  },
});