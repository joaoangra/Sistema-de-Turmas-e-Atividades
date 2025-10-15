# Sistema de Turmas e Atividades

## Descrição do Projeto

Este projeto consiste no desenvolvimento de um sistema web full-stack para controle de turmas e atividades de professores, conforme as especificações de uma avaliação prática. O sistema permite que professores se autentiquem, visualizem, registrem e excluam suas turmas, além de registrar e listar atividades para cada turma. O frontend é construído com HTML, CSS e JavaScript puro, enquanto o backend é desenvolvido com Node.js e Express, utilizando Prisma como ORM para interação com o banco de dados SQLite.

## Diagramas

### Diagrama de Caso de Uso

O diagrama de caso de uso representa as interações entre os atores (Professor) e o sistema, detalhando as funcionalidades principais.

![Diagrama de Caso de Uso](https://private-us-east-1.manuscdn.com/sessionFile/Cr6KasKbj70xlQrroELPUu/sandbox/XvMccVRHQbRmFwEbk3P3HQ-images_1760462169299_na1fn_L2hvbWUvdWJ1bnR1L2RvY3MvdXNlX2Nhc2U.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQ3I2S2FzS2JqNzB4bFFycm9FTFBVdS9zYW5kYm94L1h2TWNjVlJIUWJSbUZ3RWJrM1AzSFEtaW1hZ2VzXzE3NjA0NjIxNjkyOTlfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyUnZZM012ZFhObFgyTmhjMlUucG5nIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=bvY6K5OwD5DPGw3PlHWwaeHYvsowBjg-2tQpJE-R6rErh8Ok4M3jkMAf17JIpYLXWpSAinQKz5PVpvXm3OmqMRxKg~JEvOXOrBHY2LYm1Cdh6fooa0z1mh3svG5CimOG85ea~SFzhQAwmPetW4lcIQ1mDdQRpRsaVhJqWPydGRuq9L-OiJUnL9OlqJRxM36Ag7hF1feTMcvJb2kB4SELmumg4y8eE7ljEuGwH3BoSuL28qdx87vS8EwtewXuN~UFqxytHQekB92lo5vKIU5w8fs2uBtg65eWYhBUzh0i5Pd~m8wxa01iK4rsMNew3QGIhKLD6JOsrorqoA1KNvPbaw__)

### Diagrama Entidade Relacionamento (DER)

O DER ilustra a estrutura do banco de dados, incluindo as entidades (Professor, Turma, Atividade), seus atributos e os relacionamentos entre elas.

![Diagrama Entidade Relacionamento](https://private-us-east-1.manuscdn.com/sessionFile/Cr6KasKbj70xlQrroELPUu/sandbox/XvMccVRHQbRmFwEbk3P3HQ-images_1760462169316_na1fn_L2hvbWUvdWJ1bnR1L2RvY3MvZGVy.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQ3I2S2FzS2JqNzB4bFFycm9FTFBVdS9zYW5kYm94L1h2TWNjVlJIUWJSbUZ3RWJrM1AzSFEtaW1hZ2VzXzE3NjA0NjIxNjkzMTZfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwyUnZZM012WkdWeS5wbmciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ReFwGrMqY5Qq3y9i7bQP2rRZ3y8S5rDvziYIAAwSafGDje1qCSBFas69m8Iz34LCKsXhE1M2OKcdgbegx9XsVbRvb7bZiXRU72PC6oxrrvh2MQ47AbK4EjEUi4DXSobCqOEoRfSLzJYdASze6eFJ1sTY2MRs9fDDJ7V0rGlR8qTjcgxUCfDs8XEOGp1FtJ1d8mcFZaF4pxWtSC1hFhMLneVRdGlR9gTiRY65ezXotXwy4R2cFb7uTEsYStWMaDxhecFuakYMzK5mojeTWbluUDn1RKw3VaPMYMUoMhOE5HHCJVuysm4lKQ4j-N00NpHzg~oYLl1AzK6C9LewZW~UeA__)

## Tecnologias Utilizadas

*   **Frontend**: HTML5, CSS3, JavaScript
*   **Backend**: Node.js, Express.js
*   **ORM**: Prisma
*   **Banco de Dados**: SQLite

## Estrutura do Projeto

```
. 
├── api/                     # Contém o código do backend (Node.js, Express, Prisma)
│   ├── node_modules/        # Dependências do Node.js
│   ├── prisma/              # Arquivos de configuração do Prisma (schema.prisma, migrations)
│   ├── .env                 # Variáveis de ambiente (DATABASE_URL, PORT)
│   ├── .gitignore           # Arquivos e diretórios a serem ignorados pelo Git
│   ├── index.js             # Ponto de entrada da API (servidor Express)
│   └── package.json         # Metadados e dependências do projeto Node.js
├── docs/                    # Documentação do projeto (diagramas, script SQL)
│   ├── der.d2               # Código-fonte do Diagrama Entidade Relacionamento (D2)
│   ├── der.png              # Imagem do Diagrama Entidade Relacionamento
│   ├── use_case.md          # Código-fonte do Diagrama de Caso de Uso (Mermaid)
│   ├── use_case.png         # Imagem do Diagrama de Caso de Uso
│   └── database.sql         # Script SQL para criação e população do banco de dados
└── web/                     # Contém o código do frontend (HTML, CSS, JavaScript)
    ├── index.html           # Tela de login
    ├── dashboard.html       # Tela principal do professor
    ├── atividades.html      # Tela de atividades da turma
    ├── styles.css           # Estilos CSS globais
    ├── login.js             # Lógica JavaScript para a tela de login
    ├── dashboard.js         # Lógica JavaScript para a tela principal
    └── atividades.js        # Lógica JavaScript para a tela de atividades
```

## Como Executar o Projeto

Siga os passos abaixo para configurar e executar o projeto em sua máquina local.

### Pré-requisitos

Certifique-se de ter as seguintes ferramentas instaladas:

*   [Node.js](https://nodejs.org/en/download/) (versão 14 ou superior)
*   [npm](https://www.npmjs.com/get-npm) (gerenciador de pacotes do Node.js, geralmente vem com o Node.js)

### 1. Configuração do Backend (API)

1.  **Navegue até o diretório `api`:**
    ```bash
    cd api
    ```

2.  **Instale as dependências do Node.js:**
    ```bash
    npm install
    ```

3.  **Configuração do Prisma e Banco de Dados (Manual)**:
    Como o Prisma não conseguiu inicializar automaticamente no ambiente de desenvolvimento, você precisará configurá-lo manualmente. Siga estes passos:

    a.  **Inicialize o Prisma:**
        ```bash
        npx prisma init
        ```
        Este comando criará a pasta `prisma` e o arquivo `schema.prisma` (se ainda não existirem) e um arquivo `.env` na raiz do diretório `api`.

    b.  **Configure o `schema.prisma`:**
        Abra o arquivo `prisma/schema.prisma` e certifique-se de que ele contenha a seguinte configuração para o `datasource db` e os modelos `Professor`, `Turma` e `Atividade`:

        ```prisma
        generator client {
          provider = "prisma-client-js"
        }

        datasource db {
          provider = "sqlite"
          url      = env("DATABASE_URL")
        }

        model Professor {
          id      Int      @id @default(autoincrement())
          nome    String
          email   String   @unique
          senha   String
          turmas  Turma[]
        }

        model Turma {
          id          Int       @id @default(autoincrement())
          nome        String
          professor   Professor @relation(fields: [professorId], references: [id])
          professorId Int
          atividades  Atividade[]
        }

        model Atividade {
          id          Int     @id @default(autoincrement())
          descricao   String
          turma       Turma   @relation(fields: [turmaId], references: [id])
          turmaId     Int
        }
        ```

    c.  **Configure o arquivo `.env`:**
        Abra o arquivo `.env` (localizado em `api/.env`) e adicione/modifique a linha `DATABASE_URL` para apontar para um banco de dados SQLite local. Adicione também a porta do servidor:

        ```dotenv
        DATABASE_URL="file:./dev.db"
        PORT=3000
        ```

    d.  **Aplique as migrações do Prisma:**
        Este comando criará o arquivo de banco de dados `dev.db` e as tabelas definidas no `schema.prisma`.
        ```bash
        npx prisma migrate dev --name init
        ```
        Se for solicitado um nome para a migração, digite `init`.

    e.  **Popule o banco de dados (opcional, mas recomendado para testes):**
        Você pode usar o script SQL fornecido em `docs/database.sql` para popular o banco de dados com dados de teste. Para fazer isso, você pode usar uma ferramenta como o [DB Browser for SQLite](https://sqlitebrowser.org/dl/) ou executar comandos SQL diretamente. O arquivo `dev.db` será criado na pasta `api/prisma` após a migração.

        **Exemplo de como popular usando o `sqlite3` (se instalado):**
        ```bash
        sqlite3 prisma/dev.db < ../docs/database.sql
        ```
        *Certifique-se de estar no diretório `api` ao executar este comando.*

4.  **Inicie o servidor backend:**
    ```bash
    node index.js
    ```
    O servidor estará rodando em `http://localhost:3000`.

### 2. Configuração e Execução do Frontend (Web)

1.  **Navegue até o diretório `web`:**
    ```bash
    cd ../web
    ```

2.  **Abra os arquivos HTML no navegador:**
    Você pode abrir diretamente os arquivos `index.html`, `dashboard.html` e `atividades.html` em seu navegador. O JavaScript fará as requisições para o backend rodando em `http://localhost:3000`.

    *   Para começar, abra `index.html` no seu navegador preferido.

## Credenciais de Teste (para dados mocados ou populados via script SQL)

Você pode usar as seguintes credenciais para testar o login:

*   **E-mail**: `profA@email.com`
*   **Senha**: `123`

## Entregas

O projeto está estruturado para atender às seguintes entregas:

*   **Pasta `./docs`**: Contém os diagramas (`der.png`, `use_case.png`) e o script SQL (`database.sql`).
*   **Pasta `./api`**: Contém o backend completo.
*   **Pasta `./web`**: Contém o frontend completo.
*   **Arquivo `README.md`**: Este arquivo, com a lista de tecnologias/infraestrutura e o passo a passo para executar o sistema.

---

**Desenvolvido por:** Manus AI
**Data:** 14 de Outubro de 2025

