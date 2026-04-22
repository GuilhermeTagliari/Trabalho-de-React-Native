import React from 'react';
import { Text, TouchableOpacity, Alert, StyleSheet, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import DetalhesScreen from '../screens/DetalhesScreen';
import GrupoScreen from '../screens/GrupoScreen';

const Pilha = createStackNavigator();

function BotaoLogout({ onPress }) {
  return (
    <TouchableOpacity style={estilos.botaoHeader} onPress={onPress} activeOpacity={0.7}>
      <Text style={estilos.textoBotaoHeader}>Sair</Text>
    </TouchableOpacity>
  );
}

function BotaoGrupo({ onPress }) {
  return (
    <TouchableOpacity style={estilos.botaoHeader} onPress={onPress} activeOpacity={0.7}>
      <Text style={estilos.textoBotaoHeader}>Informações</Text>
    </TouchableOpacity>
  );
}

function BotaoVoltar({ onPress }) {
  return (
    <TouchableOpacity style={[estilos.botaoHeader, { marginLeft: 12 }]} onPress={onPress} activeOpacity={0.7}>
      <Text style={estilos.textoBotaoHeader}>← Voltar</Text>
    </TouchableOpacity>
  );
}

function PilhaAutenticada() {
  const { sair, usuario } = useAuth();

  function confirmarLogout(navigation) {
    Alert.alert(
      'Sair da conta',
      `Tem certeza que deseja sair, ${usuario}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: sair,
        },
      ]
    );
  }

  return (
    <Pilha.Navigator
      screenOptions={{
        headerStyle: estilos.headerEstilo,
        headerTintColor: '#ffffff',
        headerTitleStyle: estilos.headerTituloEstilo,
        headerBackTitleVisible: false,
      }}
    >
      <Pilha.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Produtos',
          headerLeft: () => (
            <BotaoLogout onPress={() => confirmarLogout(navigation)} />
          ),
          headerRight: () => (
            <BotaoGrupo onPress={() => navigation.navigate('Grupo')} />
          ),
        })}
      />
      <Pilha.Screen
        name="Detalhes"
        component={DetalhesScreen}
        options={({ navigation }) => ({
          title: 'Detalhes do Produto',
          headerLeft: () => (
            <BotaoVoltar onPress={() => navigation.goBack()} />
          ),
        })}
      />
      <Pilha.Screen
        name="Grupo"
        component={GrupoScreen}
        options={({ navigation }) => ({
          title: 'Informações do Grupo',
          headerLeft: () => (
            <BotaoVoltar onPress={() => navigation.goBack()} />
          ),
        })}
      />
    </Pilha.Navigator>
  );
}

function PilhaLogin() {
  return (
    <Pilha.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Pilha.Screen name="Login" component={LoginScreen} />
    </Pilha.Navigator>
  );
}

export default function AppNavigator() {
  const { token, carregandoAuth } = useAuth();

  if (carregandoAuth) {
    return (
      <View style={estilos.containerCarregando}>
        <Text style={estilos.logoCarregando}>EletroHub</Text>
        <ActivityIndicator size="large" color="#4f9eff" style={{ marginTop: 20 }} />
        <Text style={estilos.textoCarregando}>Carregando...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {token ? <PilhaAutenticada /> : <PilhaLogin />}
    </NavigationContainer>
  );
}

const estilos = StyleSheet.create({
  headerEstilo: {
    backgroundColor: '#111111',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
  },
  headerTituloEstilo: {
    fontWeight: '700',
    fontSize: 18,
    color: '#f2f2f2',
  },
  botaoHeader: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: '#1c1c1c',
    borderWidth: 1,
    borderColor: '#2e2e2e',
  },
  textoBotaoHeader: {
    color: '#4f9eff',
    fontSize: 13,
    fontWeight: '600',
  },
  containerCarregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f0f0f',
  },
  logoCarregando: {
    fontSize: 32,
    fontWeight: '800',
    color: '#4f9eff',
  },
  textoCarregando: {
    marginTop: 12,
    fontSize: 14,
    color: '#666666',
  },
});
