# App Filmes — React Native com Expo

Aplicativo mobile para gerenciamento de um catálogo de filmes (CRUD completo).

## Tecnologias

- React Native
- Expo SDK 54
- JavaScript

## Pré-requisitos

- Node.js instalado
- Expo Go instalado no celular (versão SDK 54)
- Backend da aplicação rodando

## Instalação

```bash
npm install
```

## Configuração

No arquivo `src/services/api.js`, altere o IP para o endereço da sua máquina na rede local:

```js
const API_URL = 'http://SEU_IP:3000/api';
```

Para descobrir seu IP, rode no terminal:
- Windows: `ipconfig` (campo "Endereço IPv4")
- Mac/Linux: `ifconfig`

## Execução

```bash
npx expo start
```

Escaneie o QR Code com o aplicativo **Expo Go** no celular.

## Funcionalidades

- Cadastrar filme (título, diretor, ano, gênero, sinopse, nota, poster)
- Listar todos os filmes cadastrados
- Editar filme existente
- Excluir filme com confirmação
