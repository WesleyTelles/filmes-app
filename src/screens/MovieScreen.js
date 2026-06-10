import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  atualizarFilme,
  criarFilme,
  deletarFilme,
  listarFilmes,
} from '../services/api';
import { styles } from '../styles/movieStyles';

const filmeInicial = {
  titulo: '',
  diretor: '',
  ano: '',
  genero: '',
  sinopse: '',
  nota: '',
  poster: '',
};

export default function MovieScreen() {
  const [filmes, setFilmes] = useState([]);
  const [form, setForm] = useState(filmeInicial);
  const [filmeEditando, setFilmeEditando] = useState(null);

  useEffect(() => {
    carregarFilmes();
  }, []);

  async function carregarFilmes() {
    try {
      const dados = await listarFilmes();
      setFilmes(dados);
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  function alterarCampo(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  function limparFormulario() {
    setForm(filmeInicial);
    setFilmeEditando(null);
  }

  async function salvarFilme() {
    if (!form.titulo || !form.diretor || !form.ano || !form.genero || !form.sinopse || !form.nota) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios.');
      return;
    }

    const filme = {
      ...form,
      ano: Number(form.ano),
      nota: Number(form.nota),
    };

    try {
      if (filmeEditando) {
        await atualizarFilme(filmeEditando._id, filme);
      } else {
        await criarFilme(filme);
      }

      limparFormulario();
      carregarFilmes();
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  function editarFilme(filme) {
    setFilmeEditando(filme);
    setForm({
      titulo: filme.titulo,
      diretor: filme.diretor,
      ano: String(filme.ano),
      genero: filme.genero,
      sinopse: filme.sinopse,
      nota: String(filme.nota),
      poster: filme.poster || '',
    });
  }

  function confirmarExclusao(id) {
    Alert.alert('Remover filme', 'Deseja remover este filme?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletarFilme(id);
            carregarFilmes();
          } catch (error) {
            Alert.alert('Erro', error.message);
          }
        },
      },
    ]);
  }

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        {!!item.poster && <Image source={{ uri: item.poster }} style={styles.moviePoster} />}
        <Text style={styles.movieTitle}>{item.titulo}</Text>
        <Text style={styles.movieDirector}>Diretor: {item.diretor}</Text>
        <Text style={styles.movieMeta}>{item.ano} • {item.genero}</Text>
        <Text style={styles.movieSynopsis}>{item.sinopse}</Text>
        <Text style={styles.movieRating}>Nota: {item.nota}/10</Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.editButton} onPress={() => editarFilme(item)}>
            <Text style={styles.buttonText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={() => confirmarExclusao(item._id)}>
            <Text style={styles.buttonText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>Catálogo de Filmes</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título do filme"
          placeholderTextColor="#888"
          value={form.titulo}
          onChangeText={(valor) => alterarCampo('titulo', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Diretor"
          placeholderTextColor="#888"
          value={form.diretor}
          onChangeText={(valor) => alterarCampo('diretor', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Ano (ex: 2023)"
          placeholderTextColor="#888"
          value={form.ano}
          keyboardType="numeric"
          onChangeText={(valor) => alterarCampo('ano', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Gênero (ex: Ação, Drama)"
          placeholderTextColor="#888"
          value={form.genero}
          onChangeText={(valor) => alterarCampo('genero', valor)}
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Sinopse"
          placeholderTextColor="#888"
          value={form.sinopse}
          multiline
          onChangeText={(valor) => alterarCampo('sinopse', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Nota de 0 a 10"
          placeholderTextColor="#888"
          value={form.nota}
          keyboardType="numeric"
          onChangeText={(valor) => alterarCampo('nota', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="URL do poster"
          placeholderTextColor="#888"
          value={form.poster}
          onChangeText={(valor) => alterarCampo('poster', valor)}
        />

        <TouchableOpacity style={styles.button} onPress={salvarFilme}>
          <Text style={styles.buttonText}>{filmeEditando ? 'Atualizar filme' : 'Cadastrar filme'}</Text>
        </TouchableOpacity>

        {filmeEditando && (
          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={limparFormulario}>
            <Text style={styles.buttonText}>Cancelar edição</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filmes}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum filme cadastrado.</Text>}
      />
    </KeyboardAvoidingView>
  );
}
