# Portfólio — Thiago Cortes

Next.js 16 (App Router) + Tailwind v4. Site estático, sem banco de dados.

## Rodar

```bash
npm install
npm run dev          # desenvolvimento — http://localhost:3000
npm run build        # build de produção
npm start            # serve o build standalone
npm run lint
```

## Adicionar um projeto na seção "Projetos Realizados"

Edite [`src/data/projects.ts`](src/data/projects.ts) e adicione um objeto ao array `projects`.
A ordem do array é a ordem que aparece na página.

```ts
{
  id: "chatbot-atendimento",              // único e estável
  title: "Chatbot de Atendimento",        // Nome do projeto
  description: "O que o projeto faz...",  // Descrição (aceita \n\n para parágrafos)
  technologies: ["N8N", "OpenAI"],        // Stacks utilizadas
  imageUrl: "/projects/chatbot.png",      // opcional
  projectUrl: "https://exemplo.com",      // opcional
  githubUrl: "https://github.com/...",    // opcional
}
```

- **Imagem**: coloque o arquivo em `public/projects/` e referencie como `/projects/nome.png`.
  Proporção recomendada 16:9. Para usar imagem hospedada fora, libere o domínio em
  `images.remotePatterns` no [`next.config.ts`](next.config.ts).
- **Card**: mostra imagem, título, descrição (2 linhas) e as **3 primeiras** tecnologias.
- **Modal** (ao clicar no card): descrição completa, **todas** as tecnologias e os botões
  de GitHub / Ver Projeto — cada botão só aparece se a URL correspondente existir.
- **Projeto privado**: se o projeto não tiver `projectUrl` **nem** `githubUrl`, no lugar dos
  botões aparece um placeholder cinza "Projeto privado", não clicável, com um tooltip no
  hover (ou no foco pelo teclado): _"Projeto privado — não é possível acessar"_.
  Basta omitir os dois campos. Se apenas um existir, o outro some e o botão restante
  continua funcionando normalmente.
- O array vazio é tratado: a seção mostra "Nenhum projeto cadastrado ainda."

Depois de editar, rode `npm run build` e faça o deploy.

## Deploy (Docker)

```bash
docker build -t thiagocortes/portfolio:latest .
docker run -p 3000:3000 thiagocortes/portfolio:latest
```

O [`Dockerfile`](Dockerfile) é multi-stage e usa `output: "standalone"`.

## Estrutura

```
src/
├── app/
│   ├── layout.tsx          fontes Geist, metadata, <html lang="pt-BR" class="dark">
│   ├── page.tsx            hero, tech stack, contato
│   ├── globals.css         tema (cores em CSS custom properties)
│   └── favicon.ico
├── components/
│   └── projects-section.tsx  seção de projetos + modal
└── data/
    └── projects.ts         >>> os projetos ficam aqui <<<
```

## Histórico

Este repositório foi reconstruído a partir do build de produção (`portfolio-extraido`),
já que o código-fonte original foi perdido. Na versão anterior os projetos vinham de um
banco Supabase com painel admin em `/admin`; esse projeto Supabase foi deletado e os dados
se perderam. A seção agora lê de um arquivo estático no repositório — sem serviço externo
para expirar. O `/admin`, o login e o middleware de sessão foram removidos.
