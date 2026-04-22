import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

const CHAVE_TOKEN = '@eletrohub:token';
const CHAVE_USUARIO = '@eletrohub:usuario';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [carregandoAuth, setCarregandoAuth] = useState(true);

  useEffect(() => {
    carregarSessao();
  }, []);

  async function carregarSessao() {
    try {
      const tokenSalvo = await AsyncStorage.getItem(CHAVE_TOKEN);
      const usuarioSalvo = await AsyncStorage.getItem(CHAVE_USUARIO);
      if (tokenSalvo && usuarioSalvo) {
        setToken(tokenSalvo);
        setUsuario(usuarioSalvo);
      }
    } catch (erro) {
      console.log('Erro ao carregar sessão:', erro);
    } finally {
      setCarregandoAuth(false);
    }
  }

  async function entrar(novoToken, nomeUsuario) {
    try {
      await AsyncStorage.setItem(CHAVE_TOKEN, novoToken);
      await AsyncStorage.setItem(CHAVE_USUARIO, nomeUsuario);
      setToken(novoToken);
      setUsuario(nomeUsuario);
    } catch (erro) {
      console.log('Erro ao salvar sessão:', erro);
    }
  }

  async function sair() {
    try {
      await AsyncStorage.removeItem(CHAVE_TOKEN);
      await AsyncStorage.removeItem(CHAVE_USUARIO);
      setToken(null);
      setUsuario(null);
    } catch (erro) {
      console.log('Erro ao encerrar sessão:', erro);
    }
  }

  return (
    <AuthContext.Provider value={{ token, usuario, carregandoAuth, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth deve ser usado dentro do AuthProvider');
  }
  return contexto;
}
