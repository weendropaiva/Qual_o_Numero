# 🔢 Desafio Numérico — Qual é o Número?

Jogo mobile de adivinhação de números desenvolvido com **Angular + Ionic + Capacitor**. O jogador tenta descobrir um número secreto com dicas de "maior" ou "menor", tentativas limitadas e um cronômetro — em dois temas diferentes.

---

## 📱 Telas

### 🏠 Home (`home`)
Tela de boas-vindas com o título **"Adivinhe o Número Secreto"** e um botão **"Iniciar Desafio"**. Apresenta o jogo ao usuário e inicia o fluxo de cadastro.

---

### 👤 Nome do Usuário (`nome-usuario`)
Formulário simples onde o jogador digita seu **nome** antes de começar. O nome é salvo via `PlayerService` e exibido nas telas seguintes.

---

### 🎭 Escolha de Tema (`tema`)
Exibe dois cards com os temas disponíveis, cada um com nome, descrição, nível de dificuldade e faixa de números:

- **Viagem no Tempo ⏳** — Nível Fácil, números de 1 a 50
- **Laboratório Maluco 🧪** — Nível Difícil, números de 1 a 100

---

### 🎮 Jogo Tema 1 — Viagem no Tempo (`jogo-tema-1`)
Tela principal do jogo no tema temporal. O número secreto é gerado aleatoriamente entre 1 e 50. O jogador tem **7 tentativas** e **50 segundos** para acertar. A cada palpite errado, recebe dica de "maior" ou "menor". Se o tempo ou as tentativas acabarem, vai para a tela de derrota.

---

### 🎮 Jogo Tema 2 — Laboratório Maluco (`jogo-tema-2`)
Mesma mecânica do Tema 1, mas com o número secreto entre 1 e 100 e dificuldade aumentada.

---

### 🏆 Vitória (`vitoria` / `vitoria-tema-2`)
Tela de celebração exibida ao acertar o número. Mostra mensagem de parabéns com animação e botões para **jogar novamente** ou **desistir**.

---

### 💀 Derrota (`derrota-tema-1` / `derrota-tema-2`)
Tela de game over exibida quando o tempo acaba ou as tentativas se esgotam. Mostra o número correto e botões para **tentar novamente** ou **desistir**.

---

## 🛠️ Tecnologias

- [Angular](https://angular.io/) 19
- [Ionic Framework](https://ionicframework.com/) 8
- [Capacitor](https://capacitorjs.com/) 7
- TypeScript

---

## 🚀 Como Instalar e Rodar

**Pré-requisitos:** Node.js 18+ e Angular CLI instalados.

```bash
# 1. Acesse a pasta do projeto
cd app-qual-numero

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

Acesse `http://localhost:4200` no navegador. Para rodar no dispositivo mobile, use o Capacitor:

```bash
# Build do projeto
npm run build

# Sincronizar com Android/iOS
npx cap sync
npx cap open android   # ou ios
```

---

## 👤 Autores

Desenvolvido por **Weendro**