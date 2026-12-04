# Arena Hub

> Sistema web para o gestor de uma arena de esportes de areia controlar as reservas das quadras e os créditos de reposição de aula. Por meio da plataforma, o gestor consulta a disponibilidade, cadastra e altera reservas sem conflito de horário e registra os créditos dos alunos, em vez de depender do WhatsApp e da memória.

**Disciplina:** Engenharia de Software
**Instituição:** Universidade Federal de Lavras - UFLA
**Semestre:** 2026-2
**Status:** Sprint 3 — Implementação e testes (em andamento)

**Acesse o sistema:** https://arena-pyk0z5grw-jvrezendem.vercel.app

**Equipe:**
* Felipe Colaço Emmendoerfer — Product Owner (PO)
* João Vitor Rezende Marciano — Desenvolvedor Full-Stack
* Paulo Sergio Mendes Taciano — Desenvolvedor Full-Stack

---

## 1. Contexto do Problema e Solução

### 1.1 Problema

Hoje as reservas das quadras passam pelo WhatsApp e as reposições de aula dependem da memória do gestor. Esse processo gera trocas manuais de mensagens, o que favorece erros de agendamento, conflitos de horário e créditos de reposição esquecidos.

### 1.2 Solução

O Arena Hub é um sistema web usado pelo gestor da arena, pelo celular ou pelo computador. Ele mostra quais horários de cada quadra estão livres ou ocupados, valida os horários para evitar conflitos e guarda o saldo de créditos de reposição de cada aluno. Cada instalação atende uma arena, com um único gestor. Clientes e alunos aparecem só nos dados e não acessam o sistema.

**Principais funcionalidades:**
* Login obrigatório do gestor, com criação da conta no primeiro acesso
* Cadastro, consulta, alteração e exclusão de quadras
* Consulta de disponibilidade das quadras por data e horário
* Cadastro, consulta, alteração e cancelamento de reservas, sem conflito de horário
* Consulta do saldo de créditos dos alunos, liberação de crédito e baixa de crédito

> A lista completa dos requisitos funcionais (RF-001 a RF-014) está no [Documento de Requisitos](Requisitos/Documento%20de%20Requisitos%20-%20ArenaHub.docx).
   
---

## 2. Instruções para Uso

> Para quem **só quer usar** o sistema (não precisa ser desenvolvedor).

### Pré-requisitos
* **Java 21** — https://adoptium.net
* **Node.js 20.19 ou superior (LTS)** (inclui o npm) — https://nodejs.org
* **Conexão com a internet** (o banco de dados é online, hospedado no Neon)
* Arquivo **`.env`** com as credenciais do banco, fornecido pela equipe
* Git (opcional, só se for clonar em vez de baixar o ZIP) — https://git-scm.com
* *Não é necessário instalar Maven nem PostgreSQL.*

### Passo a passo
1. **Baixe o sistema:** https://github.com/jvrezendem/arenaHUB → botão **Code** → **Download ZIP** → extraia em uma pasta.
2. **Coloque o arquivo `.env`** (recebido da equipe) dentro da pasta **`backend/`**, ao lado do `pom.xml`.
3. **Inicie o backend:** abra um terminal na pasta `backend/` e rode:
   - Linux/macOS:
     ```bash
     ./mvnw spring-boot:run
     ```
   - Windows:
     ```bash
     mvnw.cmd spring-boot:run
     ```
   (as dependências são baixadas automaticamente na primeira execução). A API ficará em `http://localhost:8080`.
4. **Inicie o frontend:** abra **outro** terminal na pasta `frontend/` e rode:
   ```bash
   npm install
   npm run dev
   ```
5. **Acesse no navegador** o endereço exibido no terminal do frontend (normalmente `http://localhost:5173`).

### Problemas comuns
* **`java` não é reconhecido:** instale o Java 21 e reabra o terminal.
* **`npm` não é reconhecido:** instale o Node.js e reabra o terminal.
* **Erro de conexão com o banco:** confira se o `.env` está na pasta `backend/` e se há internet.
* **Porta 8080 já em uso:** adicione `server.port=8081` ao `backend/src/main/resources/application.properties` e ajuste o `target` do proxy em `frontend/vite.config.js` para a mesma porta.

---

## 3. Instruções para Devs

Siga os passos abaixo para preparar o ambiente e se tornar dev do projeto.

1. **Clone o projeto:**
   ```bash
   git clone https://github.com/jvrezendem/arenaHUB.git
   cd arenaHUB
   ```
   *Alternativa:* baixe o ZIP pelo botão **Code → Download ZIP** e extraia.
2. **Configure as variáveis de ambiente:** a partir da raiz do projeto, copie `backend/.env.example` para `backend/.env` e preencha com as credenciais do Neon (peça à equipe; **nunca suba o `.env` no GitHub**):
   ```bash
   cp backend/.env.example backend/.env
   ```
   ```
   DB_URL=jdbc:postgresql://<host>.neon.tech/<banco>?sslmode=require
   DB_USER=<usuario>
   DB_PASSWORD=<senha>
   JWT_KEY=<chave secreta com pelo menos 32 caracteres>
   JWT_EXPIRATION=86400000
   ```
   `JWT_KEY` é a chave usada para assinar os tokens de login e `JWT_EXPIRATION` é a validade do token em milissegundos (86400000 = 24h).

   O `backend/src/main/resources/application.properties` lê essas variáveis (o `.env` é encontrado tanto rodando da raiz do projeto quanto de dentro de `backend/`):
   ```properties
   spring.config.import=optional:file:./backend/.env[.properties],optional:file:./.env[.properties]
   spring.datasource.url=${DB_URL}
   spring.datasource.username=${DB_USER}
   spring.datasource.password=${DB_PASSWORD}
   jwt.key=${JWT_KEY}
   jwt.expiration=${JWT_EXPIRATION}
   ```
3. **Instale as dependências:**
   ```bash
   cd backend && ./mvnw clean install -DskipTests
   cd ../frontend && npm install
   ```
4. **Execute o backend** (pasta `backend/`):
   ```bash
   ./mvnw spring-boot:run
   ```
5. **Execute o frontend** (pasta `frontend/`):
   ```bash
   npm run dev
   ```
6. **Acesse no navegador** o endereço exibido pelo frontend (ex.: `http://localhost:5173`) — você deverá ver o sistema funcionando.

**Rodar os testes (backend):** os testes usam o perfil `test`, com um banco H2 em memória, e não gravam no Neon. Mantenha o `backend/.env` configurado, porque as variáveis de JWT continuam sendo lidas dele.
```bash
cd backend && ./mvnw test
```

**Relatório de cobertura (JaCoCo):** gerado na fase `verify`. Depois de rodar o comando abaixo, abra `backend/target/site/jacoco/index.html`.
```bash
cd backend && ./mvnw verify
```

**Casos de teste de validação (testes de sistema):** o roteiro dos testes feitos pela interface está em [`testes/`](testes/).

### Fluxo de trabalho (Git)

* **Branches fixas:** `main` guarda só versões estáveis (baselines publicadas em Releases) e `develop` reúne o trabalho em andamento. Não se faz commit direto em nenhuma das duas.
* **Uma branch por tarefa**, criada a partir da `develop`: `feature/nome-da-tarefa`, `fix/nome-do-bug` ou `docs/nome-do-documento`.
* **Commits pequenos e frequentes**, no formato `tipo: descrição`, conforme o documento [Padronização de Commits](Padr%C3%B5es%20Adotados/Padronizacao_de_Commits.pdf). Os tipos são:
  * `feat`: adiciona uma funcionalidade. Exemplo: `feat: adicionar cadastro de reservas`.
  * `fix`: corrige um erro. Exemplo: `fix: corrigir cálculo do saldo de créditos`.
  * `docs`: altera ou adiciona documentação, como este README. Exemplo: `docs: atualizar instruções do README`.
  * `chore`: build, dependências e arquivos de configuração. Exemplo: `chore: atualizar dependências do projeto`.
* **Pull Request** para a `develop`, com revisão de pelo menos um colega antes do merge.
* **Ao terminar a tarefa:** merge na `develop` e atualização do cartão no Kanban. A `develop` só vai para a `main` quando a equipe fecha uma versão.
* **Nunca suba** o `backend/.env` nem outros arquivos com credenciais.

---

## 4. Tecnologias

- **frontend:** JavaScript (ES2022), React 19, Vite, React Router, Axios, Tailwind CSS 4 e flowbite-react
- **backend:** Java 21, Spring Boot 4.1.2, Maven 3.10.0 (via Maven Wrapper), Spring Web MVC 4.1.2, Spring Data JPA 4.1.2, Spring Security 4.1.2, Bean Validation (Spring Boot Starter Validation 4.1.2), autenticação por token JWT (jjwt 0.12.6)
- **banco de dados:** PostgreSQL hospedado no [Neon](https://neon.tech); H2 em memória nos testes
- **testes:** JUnit (Spring Boot Test 4.1.2) e JaCoCo 0.8.16 (cobertura)
- **outras:**
  - Lombok — reduz código repetitivo (getters, setters, construtores) nas classes Java.
  - Driver JDBC do PostgreSQL — conexão do backend com o banco.
  - Git e GitHub — controle de versão e releases.
  - Trello — backlog do produto e quadro Kanban das sprints.
  - Figma — prototipação das interfaces.
  - Vercel — hospedagem do frontend (build do Vite publicado a cada push).
  - Render — hospedagem do backend (Web Service com Docker e Java 21).
  - Astah UML  — diagramas de casos de uso, classes, sequência e implantação.
  - Visual Studio Code  — editor de código (IDE) usado no desenvolvimento do backend e do frontend.

---

## 5. Organização do Projeto

Este projeto está organizado nas pastas descritas abaixo:

### Estrutura de Pastas

```
arenahub/
├── backend/            projeto Spring Boot
├── frontend/           projeto React
├── Requisitos/         requisitos, protótipo e diagramas
├── Padrões Adotados/   padrões da equipe
├── testes/             casos de teste de validação
├── .gitignore
└── README.md
```

*   **`backend/`**: API em Spring Boot.
    *   **`src/main/java/com/arenahub/arenahub/`**: código-fonte principal.
        *   **`controller/`**: recebem as requisições e devolvem as respostas (API REST).
        *   **`service/`**: regras de negócio (ex.: validação de conflito de horários).
        *   **`database/`**: acesso aos dados: `models/` (entidades, como Quadra, Reserva, Cliente e Gestor), `enums/`, `repository/` (Spring Data JPA) e `carga/` (carga inicial dos alunos).
        *   **`dto/`**: objetos de transferência de dados.
        *   **`config/`**, **`exception/`** e **`handler/`**: segurança e token JWT, exceções das regras de negócio e tratamento de erros da API.
    *   **`src/main/resources/application.properties`**: configurações (banco, porta etc.).
    *   **`src/test/`**: testes automatizados (testes de unidade dos repositórios e dos services, mais `resources/application-test.properties` com o banco H2).
    *   **`.env.example`**: modelo das variáveis de ambiente (sem dados reais). O `.env` real fica nesta mesma pasta e não é versionado.
    *   **`pom.xml`**: dependências e configuração do Maven.
    *   **`mvnw` / `mvnw.cmd`**: Maven Wrapper (roda o projeto sem instalar o Maven).
*   **`frontend/`**: interface web em React.
    *   **`src/`**: `pages/` (telas), `components/`, `api/` (acesso à API), `contexts/` (login), `hooks/`, `styles/` e `utils/`.
    *   **`public/`**: arquivos estáticos (ícones e favicon).
    *   **`package.json`**: dependências e scripts do npm.
*   **`Requisitos/`**: Documento de Requisitos, Protótipo de Interfaces e **`Diagramas/`** (imagens `.png`, o `LEIAME.md` e a pasta `Astah/` com os arquivos originais `.asta`).
*   **`Padrões Adotados/`**: padrões da equipe: Regras de Verificação e Análise de Requisitos, Padronização de Commits e Regras de Codificação.
*   **`testes/`**: Casos de Teste de Validação, o roteiro dos testes de sistema.

---

## 6. Gestão do Projeto

* **Backlog e Kanban:** [quadro no Trello](https://trello.com/b/qX3CujEw/arenahub-kanban-do-projeto-final)
* **Protótipo de interfaces (Figma):** [ArenaHub no Figma](https://www.figma.com/design/1a8orEsl0C3b1zXw4HmNEc)
* **Hospedagem:** frontend na [Vercel](https://vercel.com), backend no [Render](https://render.com) e banco no [Neon](https://neon.tech).
* **Releases:** veja a aba [Releases](https://github.com/jvrezendem/arenaHUB/releases) (baselines do projeto).

| Sprint | Foco | Situação |
|--------|------|----------|
| 0 | Preparação do ambiente | Finalizada |
| 1 | Especificação do produto (requisitos, casos de uso, protótipo) | Finalizada |
| 2 | Projeto e implementação | Finalizada |
| 3 | Implementação e testes (CRUD de quadra e de reserva, testes de unidade e de sistema) | Em andamento |
