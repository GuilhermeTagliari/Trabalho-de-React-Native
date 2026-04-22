import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const LABELS_CATEGORIAS = {
  electronics: 'Eletrônicos',
  jewelery: 'Joias',
  "men's clothing": 'Roupas Masculinas',
  "women's clothing": 'Roupas Femininas',
};

export default function FiltroCategoria({ categorias, categoriaSelecionada, aoSelecionarCategoria, aoLimpar }) {
  return (
    <View style={estilos.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={estilos.scrollConteudo}
      >
        <TouchableOpacity
          style={[estilos.botao, !categoriaSelecionada && estilos.botaoAtivo]}
          onPress={aoLimpar}
          activeOpacity={0.7}
        >
          <Text style={[estilos.textoBotao, !categoriaSelecionada && estilos.textoBotaoAtivo]}>
            Todos
          </Text>
        </TouchableOpacity>

        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[estilos.botao, categoriaSelecionada === cat && estilos.botaoAtivo]}
            onPress={() => aoSelecionarCategoria(cat)}
            activeOpacity={0.7}
          >
            <Text style={[estilos.textoBotao, categoriaSelecionada === cat && estilos.textoBotaoAtivo]}>
              {LABELS_CATEGORIAS[cat] || cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: '#111111',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
  },
  scrollConteudo: {
    paddingHorizontal: 16,
    gap: 8,
  },
  botao: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2e2e2e',
    backgroundColor: '#1c1c1c',
    marginRight: 8,
  },
  botaoAtivo: {
    backgroundColor: '#4f9eff',
    borderColor: '#4f9eff',
  },
  textoBotao: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888888',
  },
  textoBotaoAtivo: {
    color: '#ffffff',
  },
});
