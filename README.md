# Iniciando um Projeto TypeScript

## 1. Inicializar o projeto Node.js

```bash
npm init -y
```

Cria o arquivo `package.json`, responsável por armazenar informações do projeto, dependências e scripts.

---

## 2. Instalar as dependências de desenvolvimento

```bash
npm install typescript tsx @types/node --save-dev
```

### O que cada pacote faz?

- **typescript**: adiciona suporte à linguagem TypeScript.
- **tsx**: permite executar arquivos `.ts` diretamente sem precisar compilá-los manualmente.
- **@types/node**: fornece as definições de tipos do Node.js para o TypeScript.

O parâmetro `--save-dev` indica que essas dependências são utilizadas apenas durante o desenvolvimento.

---

## 3. Criar o arquivo de configuração do TypeScript

```bash
npx tsc --init
```

Gera o arquivo `tsconfig.json`, que define como o TypeScript deve analisar e compilar o código.

---

## 4. Criar a estrutura inicial do projeto

```bash
mkdir src
touch src/index.ts
```

Estrutura:

```
.
├── src
│   └── index.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## 5. Escrever o primeiro código

Arquivo `src/index.ts`:

```ts
const message: string = "Hello, TypeScript!";

console.log(message);
```

---

## 6. Adicionar scripts ao package.json

```json
{
  "scripts": {
    "dev": "tsx src/index.ts",
    "build": "tsc"
  }
}
```

### Scripts

- `npm run dev`: executa o projeto em desenvolvimento.
- `npm run build`: compila os arquivos TypeScript para JavaScript.

---

## 7. Executar o projeto

```bash
npm run dev
```

Saída esperada:

```bash
Hello, TypeScript!
```

---

## Conceitos importantes

### TypeScript

TypeScript é um superset do JavaScript que adiciona tipagem estática e recursos para melhorar a experiência de desenvolvimento.

Exemplo:

```ts
const age: number = 20;
const name: string = "Tiago";
```

O TypeScript consegue detectar erros de tipo antes da execução do código.

### tsx

Sem `tsx`, seria necessário:

```bash
npx tsc
node dist/index.js
```

Com `tsx`, basta:

```bash
npm run dev
```

### tsconfig.json

Arquivo responsável por configurar o comportamento do compilador TypeScript, incluindo:

- versão do JavaScript gerada;
- sistema de módulos;
- verificação de tipos;
- diretórios de entrada e saída.

---

## Próximos passos

Após essa configuração básica, você pode adicionar bibliotecas como:

- Express (APIs REST)
- Prisma (ORM)
- Mongoose (MongoDB)
- Jest (testes)
- Zod (validação)
- dotenv (variáveis de ambiente)

Esse setup serve como base para a maioria dos projetos backend em Node.js + TypeScript.
