# Imagens NASA

Aplicativo mobile desenvolvido com Expo e React Native para consumir a API APOD da NASA.

O app exibe a imagem astronômica do dia e permite buscar uma imagem de uma data específica.

## Tecnologias usadas

- React Native
- Expo
- JavaScript
- NASA APOD API

## API utilizada

Este projeto usa a API Astronomy Picture of the Day da NASA:

```text
https://api.nasa.gov/planetary/apod
```

A API retorna informações como:

- titulo da publicação
- data
- imagem ou vídeo
- explicação sobre o conteúdo astronômico

## Configuração da chave da API

Para o app funcionar, é necessário criar um arquivo `.env` dentro da pasta do projeto.

Exemplo:

```env
EXPO_PUBLIC_NASA_API_KEY=sua_chave_da_api_aqui
```

No código, a chave é acessada assim:

```js
const API_KEY = process.env.EXPO_PUBLIC_NASA_API_KEY;
```

O arquivo `.env` não deve ser enviado para o GitHub. Por isso, ele deve estar listado no `.gitignore`.

## Como executar o projeto

Instale as dependências:

```bash
npm install
```

Inicie o Expo:

```bash
npx expo start
```

Se o app não reconhecer alterações no `.env`, rode limpando o cache:

```bash
npx expo start -c
```

## Estrutura principal

O arquivo principal do app é:

```text
App.js
```

Nele ficam:

- os estados do app
- o consumo da API com `fetch`
- a busca por data
- a exibição da imagem e dos textos
- os estilos com `StyleSheet`

## Funcionalidades

- Exibir a imagem astronômica do dia
- Mostrar título, data e explicação da publicação
- Buscar imagem por uma data digitada
- Exibir carregamento enquanto os dados são buscados
- Guardar a chave da API em variável de ambiente

## Formato da data

Para buscar uma imagem por data, use o formato:

```text
AAAA-MM-DD
```

Exemplo:

```text
2024-01-15
```

## Observação

Algumas publicações da NASA podem ser vídeos em vez de imagens. Nesse caso, o app precisa tratar o campo `media_type` retornado pela API.
