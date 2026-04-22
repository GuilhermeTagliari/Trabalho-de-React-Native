import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  const { entrar } = useAuth();

  async function realizarLogin() {
    if (!usuario.trim() || !senha.trim()) {
      setErro('Por favor, preencha todos os campos.');
      return;
    }

    setErro('');
    setCarregando(true);

    try {
      const resUsuarios = await api.get('/users');
      const usuarioEncontrado = resUsuarios.data.find(
        (u) => u.username === usuario.trim()
      );

      if (!usuarioEncontrado) {
        setErro('Usuário não encontrado. Verifique o nome de usuário.');
        setCarregando(false);
        return;
      }

      if (usuarioEncontrado.password !== senha.trim()) {
        setErro('Senha incorreta. Verifique suas credenciais.');
        setCarregando(false);
        return;
      }

      const resposta = await api.post('/auth/login', {
        username: usuario.trim(),
        password: senha.trim(),
      });

      if (resposta.data && resposta.data.token) {
        await entrar(resposta.data.token, usuario.trim());
      } else {
        setErro('Resposta inesperada do servidor. Tente novamente.');
      }
    } catch (erroRequisicao) {
      if (erroRequisicao.request) {
        setErro('Sem conexão com a internet. Verifique sua rede e tente novamente.');
      } else {
        setErro('Ocorreu um erro inesperado. Tente novamente.');
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={estilos.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={estilos.scrollConteudo}
        keyboardShouldPersistTaps="handled"
      >
        <View style={estilos.cabecalho}>
          <Text style={estilos.logo}>EletroHub</Text>
          <Text style={estilos.subtitulo}>Sua loja de eletrônicos</Text>
        </View>

        <View style={estilos.formulario}>
          <Text style={estilos.titulo}>Entrar na conta</Text>

          <View style={estilos.campoContainer}>
            <Text style={estilos.label}>Usuário</Text>
            <TextInput
              style={estilos.input}
              value={usuario}
              onChangeText={(texto) => { setUsuario(texto); setErro(''); }}
              placeholder="Digite seu usuário"
              placeholderTextColor="#555555"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              editable={!carregando}
            />
          </View>

          <View style={estilos.campoContainer}>
            <Text style={estilos.label}>Senha</Text>
            <View style={estilos.containerSenha}>
              <TextInput
                style={estilos.inputSenha}
                value={senha}
                onChangeText={(texto) => { setSenha(texto); setErro(''); }}
                placeholder="Digite sua senha"
                placeholderTextColor="#555555"
                secureTextEntry={!senhaVisivel}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={realizarLogin}
                editable={!carregando}
              />
              <TouchableOpacity
                style={estilos.botaoSenha}
                onPress={() => setSenhaVisivel(!senhaVisivel)}
              >
                <Text style={estilos.textoSenha}>{senhaVisivel ? 'Ocultar' : 'Mostrar'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {erro ? (
            <View style={estilos.containerErro}>
              <Text style={estilos.textoErro}>{erro}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[estilos.botaoEntrar, carregando && estilos.botaoDesabilitado]}
            onPress={realizarLogin}
            disabled={carregando}
            activeOpacity={0.8}
          >
            {carregando ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={estilos.textoBotaoEntrar}>Entrar</Text>
            )}
          </TouchableOpacity>

          <View style={estilos.dicaContainer}>
            <Text style={estilos.dicaTitulo}>Usuários de teste:</Text>
            <Text style={estilos.dicaTexto}>Usuário: mor_2314 | Senha: 83r5^_</Text>
            <Text style={estilos.dicaTexto}>Usuário: johnd | Senha: m38rmF$</Text>
            <Text style={estilos.dicaTexto}>Usuário: jimmie_k | Senha: klein*#%*</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  scrollConteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  cabecalho: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logo: {
    fontSize: 40,
    fontWeight: '800',
    color: '#4f9eff',
    letterSpacing: 2,
  },
  subtitulo: {
    fontSize: 14,
    color: '#666666',
    marginTop: 6,
    letterSpacing: 0.5,
  },
  formulario: {
    backgroundColor: '#1c1c1c',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f2f2f2',
    marginBottom: 24,
    textAlign: 'center',
  },
  campoContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888888',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#2e2e2e',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#f2f2f2',
    backgroundColor: '#242424',
  },
  containerSenha: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderWidth: 1.5,
    borderColor: '#2e2e2e',
    borderRadius: 10,
    backgroundColor: '#242424',
    overflow: 'hidden',
  },
  inputSenha: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#f2f2f2',
    backgroundColor: '#242424',
  },
  botaoSenha: {
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderLeftWidth: 1.5,
    borderLeftColor: '#2e2e2e',
    backgroundColor: '#242424',
  },
  textoSenha: {
    fontSize: 12,
    color: '#4f9eff',
    fontWeight: '600',
  },
  containerErro: {
    backgroundColor: '#2d1010',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#ff6b6b',
  },
  textoErro: {
    color: '#ff6b6b',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  botaoEntrar: {
    backgroundColor: '#4f9eff',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#4f9eff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  botaoDesabilitado: {
    backgroundColor: '#2a4a6e',
  },
  textoBotaoEntrar: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  dicaContainer: {
    marginTop: 20,
    padding: 14,
    backgroundColor: '#161b22',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  dicaTitulo: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4f9eff',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  dicaTexto: {
    fontSize: 12,
    color: '#777777',
    marginBottom: 4,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
});
