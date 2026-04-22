import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProdutoCard({ produto, aoSelecionar }) {
  const precoFormatado = produto.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const nomeTruncado =
    produto.title.length > 50
      ? produto.title.substring(0, 50) + '...'
      : produto.title;

  return (
    <TouchableOpacity style={estilos.cartao} onPress={() => aoSelecionar(produto)} activeOpacity={0.75}>
      <View style={estilos.containerImagem}>
        <Image
          source={{ uri: produto.image }}
          style={estilos.imagem}
          resizeMode="contain"
        />
      </View>
      <View style={estilos.informacoes}>
        <Text style={estilos.nome} numberOfLines={2}>
          {nomeTruncado}
        </Text>
        <View style={estilos.rodape}>
          <Text style={estilos.categoria} numberOfLines={1}>{produto.category}</Text>
          <Text style={estilos.preco}>{precoFormatado}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: '#1c1c1c',
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  containerImagem: {
    width: 80,
    height: 80,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  imagem: {
    width: 68,
    height: 68,
  },
  informacoes: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 10,
  },
  nome: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8e8e8',
    lineHeight: 20,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoria: {
    fontSize: 11,
    color: '#666666',
    textTransform: 'capitalize',
    backgroundColor: '#242424',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    flex: 1,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#2e2e2e',
  },
  preco: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4f9eff',
  },
});
