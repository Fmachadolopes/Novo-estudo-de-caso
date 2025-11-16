# Estudo de Caso: Aplicação Web e Mobile

Este projeto é um estudo de caso de desenvolvimento profissional que consiste em duas aplicações (Web e Mobile) consumindo a mesma API REST de produtos.

## Estrutura do Projeto

* `/web`: Aplicação React com Vite e React Router.
* `/mobile`: Aplicação React Native com Expo e Expo Router.

---

## 🚀 Aplicação Web (React + Vite)

### Funcionalidades

* Página inicial com listagem de produtos.
* Página de detalhes do produto.
* Navegação entre rotas (`/` e `/produto/:id`).
* Consumo da API REST.

### Como Rodar Localmente (Web)

1.  Navegue até o diretório `web`:
    ```bash
    cd web
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```

---

## 📱 Aplicação Mobile (React Native + Expo)

### Funcionalidades

* Tela inicial com botão de navegação.
* Tela de listagem de produtos.
* Tela de detalhes do produto selecionado.
* Navegação entre telas (`/`, `/list`, `/details/:id`).
* Consumo da mesma API REST.

### Como Rodar Localmente (Mobile)

1.  Navegue até o diretório `mobile`:
    ```bash
    cd mobile
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie o servidor Expo:
    ```bash
    npx expo start
    ```
4.  Escaneie o QR Code com o app Expo Go (iOS ou Android).

---

## Referências

* **API:** [proweb.leoproti.com.br](https://proweb.leoproti.com.br/swagger-ui/index.html)
* **React:** https://react.dev/
* **Expo:** https://expo.dev/
* **React Navigation:** https://reactnavigation.org/