import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

const INTEGRANTES = [
  { nome: 'Guilherme Mercante Tagliari', ra: 'RA: 1134870' },
  { nome: 'João Ricardo Biasi', ra: 'RA: 1134269' },
  { nome: 'Lorenzo Pasa', ra: 'RA: 1134869' },
];

function CartaoIntegrante({ integrante, indice }) {
  return (
    <View style={estilos.cartaoIntegrante}>
      <View style={estilos.avatarContainer}>
        <Text style={estilos.avatarTexto}>{indice + 1}</Text>
      </View>
      <View style={estilos.infoIntegrante}>
        <Text style={estilos.nomeIntegrante}>{integrante.nome}</Text>
        <Text style={estilos.raIntegrante}>{integrante.ra}</Text>
      </View>
    </View>
  );
}

export default function GrupoScreen() {
  return (
    <ScrollView style={estilos.container} showsVerticalScrollIndicator={false}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.tituloCabecalho}>Sobre o Grupo</Text>
        <Text style={estilos.subtituloCabecalho}>EletroHub — Projeto de Faculdade</Text>
      </View>

      <View style={estilos.secao}>
        <Text style={estilos.tituloSecao}>Sobre o Projeto</Text>
        <Text style={estilos.textoDescricao}>
          O EletroHub é um aplicativo mobile desenvolvido como projeto acadêmico,
          utilizando React Native com Expo. O aplicativo consome a API
          Fake Store API para exibir produtos, permitir login de usuários e
          navegar entre categorias de produtos de forma intuitiva.
        </Text>
      </View>

      <View style={estilos.secao}>
        <Text style={estilos.tituloSecao}>Tecnologias Utilizadas</Text>
        <View style={estilos.containerTecnologias}>
          {['React Native', 'Expo', 'React Navigation', 'Axios', 'AsyncStorage'].map((tech) => (
            <View key={tech} style={estilos.badgeTech}>
              <Text style={estilos.textoBadgeTech}>{tech}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={estilos.secao}>
        <Text style={estilos.tituloSecao}>Integrantes do Grupo</Text>
        <Text style={estilos.textoDescricao}>
          Este projeto foi desenvolvido pelos seguintes integrantes:
        </Text>
        {INTEGRANTES.map((integrante, indice) => (
          <CartaoIntegrante key={indice} integrante={integrante} indice={indice} />
        ))}
      </View>

      <View style={estilos.secao}>
        <Text style={estilos.tituloSecao}>Disciplina</Text>
        <Text style={estilos.textoDescricao}>
          Disciplina: PROJETO, DESIGN E ENGENHARIA DE PROCESSOS{'\n'}
          Professor(a): Augusto Ortolan{'\n'}
          Curso: Ciências da Computação
        </Text>
      </View>

      <View style={estilos.rodape}>
        <Text style={estilos.textoRodape}>EletroHub — Todos os direitos reservados</Text>
        <Text style={estilos.textoVersao}>Versão 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f0f' },
  cabecalho: { backgroundColor: '#111111', alignItems: 'center', paddingVertical: 36, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#2a2a2a' },
  tituloCabecalho: { fontSize: 26, fontWeight: '800', color: '#f2f2f2', marginBottom: 6 },
  subtituloCabecalho: { fontSize: 14, color: '#4f9eff', fontWeight: '500' },
  secao: { backgroundColor: '#1c1c1c', margin: 16, marginBottom: 0, borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#2a2a2a' },
  tituloSecao: { fontSize: 12, fontWeight: '700', color: '#4f9eff', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 },
  textoDescricao: { fontSize: 14, color: '#aaaaaa', lineHeight: 22 },
  containerTecnologias: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badgeTech: { backgroundColor: '#0d2340', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#1a3a5c' },
  textoBadgeTech: { color: '#4f9eff', fontSize: 13, fontWeight: '600' },
  cartaoIntegrante: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#242424', borderRadius: 12, padding: 14, marginTop: 10, borderWidth: 1, borderColor: '#2e2e2e' },
  avatarContainer: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#4f9eff', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarTexto: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  infoIntegrante: { flex: 1 },
  nomeIntegrante: { fontSize: 15, fontWeight: '700', color: '#f2f2f2', marginBottom: 3 },
  raIntegrante: { fontSize: 13, color: '#666666', fontWeight: '500' },
  rodape: { alignItems: 'center', paddingVertical: 28, marginTop: 8 },
  textoRodape: { fontSize: 13, color: '#444444', marginBottom: 4 },
  textoVersao: { fontSize: 12, color: '#333333' },
});
