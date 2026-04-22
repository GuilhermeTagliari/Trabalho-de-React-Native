import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import api from '../services/api';
import ProdutoCard from '../components/ProdutoCard';
import FiltroCategoria from '../components/FiltroCategoria';

export default function HomeScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [produtosFiltrados, setProdutosFiltrados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [carregandoFiltro, setCarregandoFiltro] = useState(false);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');
  const [erroFiltro, setErroFiltro] = useState('');

  useEffect(() => {
    buscarDados();
  }, []);

  async function buscarDados() {
    setErro('');
    try {
      const [resProdutos, resCategorias] = await Promise.all([
        api.get('/products'),
        api.get('/products/categories'),
      ]);
      setProdutos(resProdutos.data);
      setProdutosFiltrados(resProdutos.data);
      setCategorias(resCategorias.data);
    } catch (erroRequisicao) {
      if (erroRequisicao.request) {
        setErro('Sem conexão com a internet. Puxe para baixo para tentar novamente.');
      } else {
        setErro('Não foi possível carregar os produtos. Tente novamente.');
      }
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  async function aoSelecionarCategoria(cat) {
    setCategoriaSelecionada(cat);
    setCarregandoFiltro(true);
    setErroFiltro('');
    try {
      const res = await api.get(`/products/category/${cat}`);
      setProdutosFiltrados(res.data);
    } catch (erroRequisicao) {
      if (erroRequisicao.request) {
        setErroFiltro('Sem conexão com a internet.');
      } else {
        setErroFiltro('Não foi possível carregar esta categoria.');
      }
      setProdutosFiltrados([]);
    } finally {
      setCarregandoFiltro(false);
    }
  }

  function limparFiltro() {
    setCategoriaSelecionada(null);
    setProdutosFiltrados(produtos);
    setErroFiltro('');
  }

  const aoAtualizar = useCallback(async () => {
    setAtualizando(true);
    setErroFiltro('');
    setErro('');

    if (categoriaSelecionada) {
      try {
        const res = await api.get(`/products/category/${categoriaSelecionada}`);
        setProdutosFiltrados(res.data);
      } catch (erroRequisicao) {
        if (erroRequisicao.request) {
          setErroFiltro('Sem conexão com a internet.');
        } else {
          setErroFiltro('Não foi possível atualizar os produtos.');
        }
      } finally {
        setAtualizando(false);
      }
    } else {
      buscarDados();
    }
  }, [categoriaSelecionada]);

  function aoSelecionarProduto(produto) {
    navigation.navigate('Detalhes', { produtoId: produto.id });
  }

  function renderizarProduto({ item }) {
    return <ProdutoCard produto={item} aoSelecionar={aoSelecionarProduto} />;
  }

  function renderizarVazio() {
    if (carregandoFiltro) return null;
    if (erroFiltro) {
      return (
        <View style={estilos.containerVazio}>
          <Text style={estilos.textoErroFiltro}>{erroFiltro}</Text>
        </View>
      );
    }
    return (
      <View style={estilos.containerVazio}>
        <Text style={estilos.textoVazio}>Nenhum produto encontrado nesta categoria.</Text>
      </View>
    );
  }

  if (carregando) {
    return (
      <View style={estilos.containerCentral}>
        <ActivityIndicator size="large" color="#4f9eff" />
        <Text style={estilos.textoCarregando}>Carregando produtos...</Text>
      </View>
    );
  }

  if (erro && produtos.length === 0) {
    return (
      <View style={estilos.containerCentral}>
        <Text style={estilos.textoErro}>{erro}</Text>
        <TouchableOpacity style={estilos.botaoTentarNovamente} onPress={buscarDados}>
          <Text style={estilos.textoBotaoTentar}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={estilos.container}>
      <FiltroCategoria
        categorias={categorias}
        categoriaSelecionada={categoriaSelecionada}
        aoSelecionarCategoria={aoSelecionarCategoria}
        aoLimpar={limparFiltro}
      />

      {categoriaSelecionada && !carregandoFiltro && (
        <View style={estilos.barraConta}>
          <Text style={estilos.textoConta}>
            {produtosFiltrados.length} produto(s) em "{categoriaSelecionada}"
          </Text>
        </View>
      )}

      {carregandoFiltro ? (
        <View style={estilos.containerCentral}>
          <ActivityIndicator size="large" color="#4f9eff" />
          <Text style={estilos.textoCarregando}>Filtrando produtos...</Text>
        </View>
      ) : (
        <FlatList
          data={produtosFiltrados}
          renderItem={renderizarProduto}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={estilos.listaConteudo}
          ListEmptyComponent={renderizarVazio}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={aoAtualizar}
              colors={['#4f9eff']}
              tintColor="#4f9eff"
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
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
  textoErroFiltro: {
    fontSize: 15,
    color: '#ff6b6b',
    textAlign: 'center',
  },
  botaoTentarNovamente: {
    backgroundColor: '#4f9eff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  textoBotaoTentar: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  listaConteudo: {
    paddingVertical: 8,
    paddingBottom: 20,
  },
  barraConta: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#161b22',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  textoConta: {
    fontSize: 13,
    color: '#4f9eff',
    fontWeight: '500',
  },
  containerVazio: {
    alignItems: 'center',
    marginTop: 60,
    paddingHorizontal: 32,
  },
  textoVazio: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
  },
});
