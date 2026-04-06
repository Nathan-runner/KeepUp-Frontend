
---

# 📝 StudyFlow - Gerenciador de Estudos

O **StudyFlow** é uma aplicação web focada na organização acadêmica, permitindo que estudantes gerenciem seus conteúdos através de um sistema de pastas e anotações. A plataforma foi desenhada para centralizar textos e links úteis, facilitando revisões futuras e a produtividade no aprendizado.

Este repositório contém o **Frontend** da aplicação, construído com React, que consome uma API REST dedicada para persistência de dados e autenticação.

---

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias:

* **React (JSX):** Biblioteca principal para construção da interface.
* **Hooks (useState, useEffect):** Para gerenciamento de estado e ciclo de vida.
* **Fetch API:** Para comunicação assíncrona com o servidor.
* **JWT (JSON Web Token):** Para autenticação segura.
* **CSS Modules:** Estilização isolada por componentes.
* **Lucide React:** Para ícones minimalistas e modernos.

---

## 🛠️ Estrutura de Pastas

A organização do projeto segue o padrão de componentização do React:

```bash
src/
├── assets/          # Imagens e arquivos estáticos
├── components/      # Componentes reutilizáveis (Botões, Inputs, Cards)
├── pages/           # Páginas principais (Login, Dashboard, Pastas)
├── services/        # Configuração da API e chamadas fetch (api.js)
├── styles/          # Estilos globais e variáveis de tema
├── utils/           # Funções auxiliares e helpers
└── App.js           # Componente raiz e rotas
```

---

## 🔐 Autenticação e Segurança

A segurança da aplicação é baseada em tokens **JWT**. O fluxo de autenticação funciona da seguinte maneira:

1.  **Login:** O usuário envia credenciais para o endpoint `/login`.
2.  **Armazenamento:** Ao receber a resposta positiva, o token JWT é salvo no `localStorage` do navegador.
3.  **Persistência:** Em cada requisição protegida (como criar pastas ou notas), o token é recuperado e enviado no cabeçalho `Authorization`:
    ```javascript
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
    ```
4.  **Logout:** O token é removido do `localStorage`, invalidando a sessão no lado do cliente.

---

## 📡 Integração com a API

Toda a lógica de comunicação com o backend está centralizada no arquivo `src/services/api.js`. Isso facilita a manutenção e a alteração da URL base entre ambientes de desenvolvimento e produção.

* **URL Base Local:** `http://localhost:3000`

### Exemplo de Chamada (Busca de Notas):
```javascript
export const getNotes = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/notes`, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return response.json();
};
```

---

## 🎨 Interface e Experiência do Usuário

O StudyFlow utiliza um **Tema Escuro (Dark Mode)** nativo, focado no conforto visual para longas horas de estudo.

* **Dashboard:** Uma visão geral onde o usuário navega entre suas pastas.
* **Editor de Notas:** Interface simples para inserção de textos e links.
* **Layout Responsivo:** Adaptado para diferentes resoluções de tela.

---

## 🏁 Como Rodar o Projeto

### Pré-requisitos
* Node.js instalado (versão 16 ou superior)
* Backend em execução (veja o repositório do servidor)

### Passo a passo
1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/studyflow-frontend.git
    ```
2.  **Entre no diretório:**
    ```bash
    cd studyflow-frontend
    ```
3.  **Instale as dependências:**
    ```bash
    npm install
    ```
4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm start
    ```
5.  Acesse `http://localhost:3000` no seu navegador.

---

## 🤝 Contribuições e Melhorias

Este projeto é de código aberto e está em constante evolução. Sinta-se à vontade para sugerir melhorias em:
* Implementação de filtros de busca nas notas.
* Adição de suporte a Markdown no editor.
* Melhoria no gerenciamento de estado global (Context API ou Redux).

Para contribuir, basta abrir uma **Issue** ou enviar um **Pull Request**.

---

Desenvolvido por **[Nathan Siqueira]** 🚀
