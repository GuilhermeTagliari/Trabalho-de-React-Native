# ⚡ EletroHub

Aplicativo mobile de e-commerce desenvolvido com **React Native + Expo**, consumindo a [Fake Store API](https://fakestoreapi.com).

---

## 📋 Sobre o Projeto

O EletroHub permite que usuários façam login, naveguem por produtos, filtrem por categorias e visualizem os detalhes de cada item, com preços exibidos em Reais (R$).

---

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Aplicativo **Expo Go** no seu celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Passos

```bash
# 1. Acesse o diretório do projeto
cd EletroHub

# 2. Instale as dependências
npm install

# 3. Inicie o servidor Expo
npx expo start

# 3.1 Inicie o servidor Expo (Caso o de cima não funcionar)
npx expo start --tunnel
```

4. Escaneie o QR code exibido no terminal com o app **Expo Go** (Android) ou com a câmera (iOS).

---

## 👤 Usuários de Teste (Fake Store API)

Para fazer login no aplicativo, use um dos usuários abaixo:

| Usuário       | Senha      |
|---------------|------------|
| `mor_2314`    | `83r5^_`   |
| `johnd`       | `m38rmF$`  |
| `jimmie_k`    | `klein*#%*`|
| `kevinryan`   | `kev02937@` |
| `donero`      | `ewedon`   |

> 💡 Para ver todos os usuários cadastrados, acesse: `https://fakestoreapi.com/users`

---

## 🛠️ Tecnologias

- **React Native** (JavaScript)
- **Expo** ~52
- **React Navigation** (Stack) v6
- **Axios** v1.7
- **AsyncStorage** — Persistência da sessão
- **Fake Store API** — `https://fakestoreapi.com`

---

## 👥 Integrantes do Grupo

| # | Nome Completo | RA |
|---|---------------|----|
| 1 | Guilherme Mercante Tagliari | 1134870 |
| 2 | João Ricardo Biasi | 1134269 |
| 3 | Lorenzo Pasa| 1134869 |

---

## 📌 Observações

- Os preços da API estão em dólares (USD) e são exibidos convertidos para o formato de moeda brasileira (R$) usando `toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })`.
- A sessão é salva com **AsyncStorage**, portanto o usuário permanece logado ao fechar e reabrir o app.
- Pull-to-refresh disponível na lista de produtos (arraste para baixo).
