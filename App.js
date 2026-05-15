import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  Image,
  Pressable,
  TextInput
} from 'react-native';

const API_KEY = process.env.EXPO_PUBLIC_NASA_API_KEY;
const API_URL = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

export default function App() {
  const [imagemNasa, setImagemNasa] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [dataEscolhida, setDataEscolhida] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((dados) => setImagemNasa(dados))
      .catch((erro) => console.log(erro))
      .finally(() => setCarregando(false));
  }, []);

  function buscarImagemPorData(){
    setCarregando(true);
    const API_URL_DATA = `${API_URL}&date=${dataEscolhida}`
    fetch(API_URL_DATA)
      .then((res) => res.json())
      .then((dados) => setImagemNasa(dados))
      .catch((erro) => console.log(erro))
      .finally(() => setCarregando(false));

  }

  if (carregando) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Carregando imagem...</Text>
      </View>
    );
  }

  return (
    <ScrollView
     style={styles.container}
     contentContainerStyle={styles.conteudo}
    >
      <StatusBar style="light" />

      <Text style={styles.titulo}>Imagens do dia NASA</Text>
      <View style={styles.areaBusca}>
        <TextInput 
          style={styles.input}
          placeholder = "AAAA-MM-DD"
          placeholderTextColor="#8fa4bf"
          value={dataEscolhida}
          onChangeText={setDataEscolhida}
        />

        <Pressable style={styles.botao} onPress={buscarImagemPorData}>
          <Text style={styles.textoBotao}>Buscar por data</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Image source = {{ uri: imagemNasa.url }} style={styles.imagem} />

        <Text style={styles.nome}>{imagemNasa.title}</Text>
        <Text style={styles.data}>Data: {imagemNasa.date}</Text>
        <Text style={styles.descricao}>{imagemNasa.explanation}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#273a70',
  },
  conteudo: {
    paddingHorizontal: 12,
    paddingTop: 50,
    paddingBottom: 60,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#10233d',
    padding: 12,
    marginTop: 15,
    borderRadius: 10,
  },
  imagem: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  data: {
    color: '#dbe7ff',
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 12,
    textAlign: 'center',
  },
  descricao: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'justify',
  },
  areaBusca: {
    gap: 10,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#2a4f7a',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});