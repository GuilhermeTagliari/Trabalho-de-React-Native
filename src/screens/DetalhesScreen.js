import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import api from '../services/api';

const LABELS_CATEGORIAS = {
  electronics: 'Eletrônicos',
  jewelery: 'Joias',
  "men's clothing": 'Roupas Masculinas',
  "women's clothing": 'Roupas Femininas',
};

export default function DetalhesScreen({ route, navigation }) {
  const { produtoId } = route.params;
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [imagemErro, setImagemErro] = useState(false);

  useEffect(() => {
    buscarDetalhes();
  }, []);

  async function buscarDetalhes() {
    setCarregando(true);
    setErro('');
    try {
      const res = await api.get(`/products/${produtoId}`);
      setProduto(res.data);
    } catch (erroRequisicao) {
      if (erroRequisicao.request) {
        setErro('Sem conexão com a internet. Verifique sua rede e tente novamente.');
      } else {
        setErro('Não foi possível carregar os detalhes do produto.');
      }
    } finally {
      setCarregando(false);
    }
  }

  if (carregando) {
    return (
      <View style={estilos.containerCentral}>
        <ActivityIndicator size="large" color="#4f9eff" />
        <Text style={estilos.textoCarregando}>Carregando detalhes...</Text>
      </View>
    );
  }

  if (erro || !produto) {
    return (
      <View style={estilos.containerCentral}>
        <Text style={estilos.textoErro}>{erro || 'Produto não encontrado.'}</Text>
        <TouchableOpacity style={estilos.botaoTentar} onPress={buscarDetalhes}>
          <Text style={estilos.textoBotaoTentar}>Tentar novamente</Text>
        </TouchableOpacity>
        <TouchableOpacity style={estilos.botaoVoltarErro} onPress={() => navigation.goBack()}>
          <Text style={estilos.textoBotaoVoltarErro}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const precoFormatado = produto.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const avaliacaoEstrelas = Math.round(produto.rating.rate);
  const estrelas = '★'.repeat(avaliacaoEstrelas) + '☆'.repeat(5 - avaliacaoEstrelas);

  return (
    <ScrollView style={estilos.container} showsVerticalScrollIndicator={false}>
      <View style={estilos.containerImagem}>
        <Image
          source={imagemErro
            ? { uri: 'https://via.placeholder.com/300x300?text=Sem+Imagem' }
            : { uri: produto.image }
          }
          style={estilos.imagem}
          resizeMode="contain"
          onError={() => setImagemErro(true)}
        />
      </View>

      <View style={estilos.conteudo}>
        <View style={estilos.badgeCategoria}>
          <Text style={estilos.textoCategoria}>
            {LABELS_CATEGORIAS[produto.category] || produto.category}
          </Text>
        </View>

        <Text style={estilos.nome}>{produto.title}</Text>

        <View style={estilos.containerAvaliacao}>
          <Text style={estilos.estrelas}>{estrelas}</Text>
          <Text style={estilos.notaAvaliacao}>{produto.rating.rate.toFixed(1)}</Text>
          <Text style={estilos.contagemAvaliacao}>({produto.rating.count} avaliações)</Text>
        </View>

        <View style={estilos.containerPreco}>
          <Text style={estilos.labelPreco}>Preço</Text>
          <Text style={estilos.preco}>{precoFormatado}</Text>
        </View>

        <View style={estilos.divisor} />

        <Text style={estilos.labelDescricao}>Descrição do produto</Text>
        <Text style={estilos.descricao}>{produto.description}</Text>

        <View style={estilos.divisor} />

        <View style={estilos.infoExtra}>
          <View style={estilos.itemInfo}>
            <Text style={estilos.labelInfo}>ID do Produto</Text>
            <Text style={estilos.valorInfo}>#{produto.id}</Text>
          </View>
          <View style={estilos.itemInfo}>
            <Text style={estilos.labelInfo}>Categoria</Text>
            <Text style={estilos.valorInfo}>{LABELS_CATEGORIAS[produto.category] || produto.category}</Text>
          </View>
          <View style={[estilos.itemInfo, { borderBottomWidth: 0 }]}>
            <Text style={estilos.labelInfo}>Avaliações</Text>
            <Text style={estilos.valorInfo}>{produto.rating.count} avaliações</Text>
          </View>
        </View>

        <TouchableOpacity
          style={estilos.botaoComprar}
          onPress={() => Alert.alert('EletroHub', 'Funcionalidade de compra em breve!')}
          activeOpacity={0.85}
        >
          <Text style={estilos.textoBotaoComprar}>Adicionar ao Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={estilos.botaoVoltarRodape}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={estilos.textoBotaoVoltarRodape}>Voltar para a lista</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  containerCentral: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f0f0f',
    paddingHorizontal: 32,
  },
  textoCarregando: {
    marginTop: 16,
    fontSize: 15,
    color: '#666666',
  },
  textoErro: {
    fontSize: 15,
    color: '#ff6b6b',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  botaoTentar: {
    backgroundColor: '#4f9eff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  textoBotaoTentar: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  botaoVoltarErro: {
    borderWidth: 1.5,
    borderColor: '#2e2e2e',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  textoBotaoVoltarErro: {
    color: '#888888',
    fontSize: 15,
    fontWeight: '600',
  },
  containerImagem: {
    backgroundColor: '#1c1c1c',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  imagem: {
    width: 240,
    height: 240,
  },
  conteudo: {
    padding: 20,
  },
  badgeCategoria: {
    alignSelf: 'flex-start',
    backgroundColor: '#0d2340',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1a3a5c',
  },
  textoCategoria: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4f9eff',
    textTransform: 'capitalize',
  },
  nome: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f2f2f2',
    lineHeight: 28,
    marginBottom: 12,
  },
  containerAvaliacao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  estrelas: {
    fontSize: 17,
    color: '#f4b942',
    marginRight: 6,
  },
  notaAvaliacao: {
    fontSize: 15,
    fontWeight: '700',
    color: '#f2f2f2',
    marginRight: 4,
  },
  contagemAvaliacao: {
    fontSize: 13,
    color: '#666666',
  },
  containerPreco: {
    backgroundColor: '#1c1c1c',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  labelPreco: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  preco: {
    fontSize: 28,
    fontWeight: '800',
    color: '#4f9eff',
  },
  divisor: {
    height: 1,
    backgroundColor: '#1e1e1e',
    marginVertical: 16,
  },
  labelDescricao: {
    fontSize: 14,
    fontWeight: '700',
    color: '#888888',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  descricao: {
    fontSize: 14,
    color: '#aaaaaa',
    lineHeight: 22,
  },
  infoExtra: {
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  itemInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#242424',
  },
  labelInfo: {
    fontSize: 13,
    color: '#666666',
  },
  valorInfo: {
    fontSize: 13,
    fontWeight: '600',
    color: '#cccccc',
    textTransform: 'capitalize',
    maxWidth: '60%',
    textAlign: 'right',
  },
  botaoComprar: {
    backgroundColor: '#4f9eff',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#4f9eff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  textoBotaoComprar: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  botaoVoltarRodape: {
    borderWidth: 1.5,
    borderColor: '#2e2e2e',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 30,
  },
  textoBotaoVoltarRodape: {
    color: '#888888',
    fontSize: 15,
    fontWeight: '600',
  },
});
