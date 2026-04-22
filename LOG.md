# LOG.md — EletroHub

## Registro de Progresso e Alterações

---

### [2026-04-19] — Criação Inicial do Projeto

**Status:** ✅ Concluído

#### Estrutura criada:
```
EletroHub/
├── App.js                          ← Ponto de entrada, Provider de autenticação
├── app.json                        ← Configurações do Expo
├── package.json                    ← Dependências do projeto
├── babel.config.js                 ← Configuração Babel
├── src/
│   ├── context/
│   │   └── AuthContext.js          ← Contexto global de autenticação (useState, useEffect, AsyncStorage)
│   ├── navigation/
│   │   └── AppNavigator.js         ← Stack Navigation com rotas autenticadas e públicas
│   ├── screens/
│   │   ├── LoginScreen.js          ← Tela de login com validação e tratamento de erros
│   │   ├── HomeScreen.js           ← Listagem de produtos com FlatList e filtro por categoria
│   │   ├── DetalhesScreen.js       ← Detalhes completos do produto
│   │   └── GrupoScreen.js          ← Informações do grupo com placeholders de integrantes
│   ├── services/
│   │   └── api.js                  ← Instância Axios configurada para Fake Store API
│   └── components/
│       ├── ProdutoCard.js          ← Card reutilizável de produto na FlatList
│       └── FiltroCategoria.js      ← ScrollView horizontal com botões de categoria
└── LOG.md / README.md
```

#### Decisões Técnicas:

| Decisão | Justificativa |
|---|---|
| `AuthContext` com AsyncStorage | Persistência da sessão entre reinicializações do app |
| `Promise.all` na HomeScreen | Carrega produtos e categorias simultaneamente, reduzindo tempo de espera |
| Stack separada por autenticação | Fluxo limpo: usuário não autenticado só vê Login |
| `headerLeft` / `headerRight` | Botões de Logout e Grupo diretamente no header da Home |
| Confirmação no Logout | `Alert.alert` antes de deslogar, prevenindo logout acidental |
| `RefreshControl` na FlatList | Pull-to-refresh para atualizar produtos sem navegar |
| Formatação `toLocaleString('pt-BR')` | Preços em reais com símbolo R$ e formatação correta |
| Tratamento de erro de imagem | Fallback para imagem placeholder se URL falhar |

#### Hooks Utilizados:
- `useState` — estados locais (produtos, erro, carregando, filtro, senha)
- `useEffect` — busca de dados na montagem dos componentes e sessão persistida
- `useCallback` — otimização do handler de refresh

#### Endpoints da Fake Store API:
- `POST /auth/login` — autenticação
- `GET /users` — listagem de usuários (para testes)
- `GET /products` — todos os produtos
- `GET /products/categories` — categorias disponíveis
- `GET /products/category/{categoria}` — produtos por categoria (via filtro local)

---

### [2026-04-19] — Instalação das Dependências

**Status:** ✅ Concluído

- Versão inicial tentou Expo 52 + React 18.3.2 → versão inexistente no registro npm
- Corrigido para **Expo 51** + **React 18.2.0** + **React Native 0.74.5** (versões estáveis confirmadas)
- Instaladas com `--legacy-peer-deps` (warnings de deprecação em pacotes transitivos — comportamento normal do ecossistema Expo)
- Total: **1110 pacotes** instalados com sucesso

#### Versões definitivas:
| Pacote | Versão |
|---|---|
| expo | ~51.0.28 |
| react | 18.2.0 |
| react-native | 0.74.5 |
| @react-navigation/native | ^6.1.18 |
| @react-navigation/stack | ^6.4.1 |
| axios | ^1.7.9 |
| @react-native-async-storage/async-storage | 1.23.1 |
| react-native-gesture-handler | ~2.16.1 |
| react-native-safe-area-context | 4.10.5 |
| react-native-screens | ~3.31.1 |

---

### [2026-04-19] — Correção de Login (iPhone)

**Status:** ✅ Corrigido

**Problema:** Falha no login no iPhone — Fake Store API instável/lenta.

**Alterações em `LoginScreen.js`:**
- Erro agora exibe mensagem detalhada com diagnóstico (timeout, sem rede, credencial errada)
- Adicionado botão **"Entrar como Demo"** (login offline sem depender da API)
- Credenciais de teste viram **botões clicáveis** que preenchem os campos automaticamente
- Dois estados de loading separados (`carregando` e `carregandoDemo`)

---

### Próximas atualizações serão registradas aqui...
