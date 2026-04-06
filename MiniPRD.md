# 🧠 Mini PRD — Sistema de Organização de Estudos

---

# 📌 Problema

## ❓ Qual problema está sendo resolvido?

Muitos estudantes que estão aprendendo programação (principalmente iniciantes autodidatas ou alunos de cursos online) acumulam conteúdos importantes — como links, anotações e conceitos — de forma desorganizada.

Essas informações acabam ficando espalhadas em:
- WhatsApp
- Bloco de notas
- Favoritos do navegador
- PDFs e vídeos

Com o tempo, isso gera:
- dificuldade para revisar conteúdos
- perda de materiais importantes
- desorganização no processo de aprendizado

---

## 💡 Por que vale a pena resolver?

Porque organização impacta diretamente a aprendizagem.

Um estudante que consegue:
- salvar conteúdos
- organizar por tema
- acessar rapidamente

tem mais eficiência nos estudos e maior retenção de conhecimento.

---

## 👤 Quem é o usuário?

Estudantes iniciantes/intermediários de programação que:

- estudam por conta própria (YouTube, cursos online, documentação)
- salvam muitos links e anotações
- não utilizam ferramentas complexas como Notion ou acham elas excessivas

Exemplo específico:
> Um aluno que está aprendendo React e salva links de documentação, vídeos e dicas, mas não consegue organizar isso de forma simples e rápida.

---

# 🛠️ Soluções

A solução proposta é uma aplicação simples de organização baseada em **pastas e notas**.

---

## 1. 🔐 Autenticação (login/registro)

Permite que cada usuário tenha seus próprios dados.

👉 Se remover:
❌ Não é possível separar dados entre usuários  
➡️ **ESSENCIAL**

---

## 2. 📁 Criação de Pastas

Permite organizar conteúdos por tema (ex: React, Node, CSS)

👉 Se remover:
❌ Todas as anotações ficam misturadas  
➡️ **ESSENCIAL**

---

## 3. 📝 Criação de Notas

Permite salvar:
- textos
- links
- pequenas anotações

👉 Se remover:
❌ O sistema perde seu propósito principal  
➡️ **ESSENCIAL**

---

## 4. 📂 Listagem de Pastas

Permite visualizar organização existente

👉 Se remover:
❌ Usuário não consegue navegar  
➡️ **ESSENCIAL**

---

## 5. 📄 Listagem de Notas por Pasta

Permite acessar conteúdo salvo dentro de cada tema

👉 Se remover:
❌ Conteúdo fica inacessível  
➡️ **ESSENCIAL**

---

# ⚙️ Decisões Técnicas

---

## 🧩 Estrutura da API

A API segue padrão REST e está organizada em 3 entidades principais:

---

### 👤 User
Representa o usuário do sistema

- id
- nome
- email
- senha

---

### 📁 Folder
Representa categorias de estudo

- id
- titulo
- UserId

---

### 📝 Note
Representa conteúdo salvo

- id
- titulo
- conteudo
- FolderId

---

## 🔗 Relações

- Um usuário possui várias pastas
- Uma pasta possui várias notas

```txt
User → Folder → Note