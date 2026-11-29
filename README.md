# Portfólio pessoal · João Pires

Portfólio de desenvolvimento de João Pires, com projetos, habilidades e contato, em português e inglês.

## Sobre o projeto

O site tem uma identidade visual inspirada em terminal, chamada "terminal noir":

- Fundo preto, tipografia monoespaçada (JetBrains Mono) para títulos e Inter para o texto corrido.
- Acentos vermelho e ciano com efeito de aberração cromática.
- Sobreposição sutil de CRT (linhas de varredura, vinheta e uma faixa de varredura lenta).
- Textos que "decodificam" a partir de ruído (hook `useScramble`) e um glitch ocasional no nome do hero.

Seções:

- **Hero**: apresentação, cargos e atalhos para projetos e contato.
- **Sobre**: texto pessoal e informações de stack e localização.
- **Habilidades**: tecnologias agrupadas por área (mobile, back-end, front-end, banco de dados e ferramentas).
- **Projetos**: lista de projetos, com o primeiro em destaque.
- **Contato**: painel estilo terminal com botões para copiar os contatos.

Idiomas: português (padrão) e inglês. O idioma escolhido fica salvo no `localStorage` e atualiza o atributo `<html lang>`.

Acessibilidade: link "Pular para o conteúdo", respeito a `prefers-reduced-motion`, foco gerenciado e conteúdo de fundo inerte no menu mobile, e estilos de foco visíveis no teclado.

## Tecnologias

- React 19 e TypeScript
- Vite
- Tailwind CSS v4 (tokens de design definidos com `@theme` em `src/index.css`)
- Framer Motion
- i18next e react-i18next
- react-icons
- ESLint

## Como rodar localmente

Requisitos: Node.js e npm.

```bash
# instalar as dependências
npm install

# servidor de desenvolvimento (por padrão em http://localhost:5173)
npm run dev

# verificação de tipos e build de produção
npm run build

# servir o build gerado em dist/
npm run preview

# lint
npm run lint
```

## Estrutura de pastas

```
src/
├── App.tsx             # componente raiz
├── main.tsx            # ponto de entrada (React)
├── i18n.ts             # configuração do i18next (idioma padrão e persistência)
├── index.css           # estilos globais, tokens do Tailwind e overlay CRT
├── components/
│   ├── ProjectCard.tsx # card de projeto
│   ├── sections/       # seções da página: Hero, About, Skills, Projects, Contact
│   └── ui/             # componentes reutilizáveis: CrtOverlay, GlitchText, ScrambleText, Reveal, SectionHeading
├── data/               # conteúdo em dados: projects.ts, skills.ts, contacts.ts
├── hooks/              # useLanguage (idioma) e useScramble (efeito de texto)
├── i18n/               # traduções: pt.json e en.json
├── img/                # imagens: logo, foto de perfil e projetos/
└── layout/             # Header, Main e Footer
```

## Como editar o conteúdo

- **Projetos**: em `src/data/projects.ts`, adicione um objeto com `id`, `name`, `image`, `technologies` e, opcionalmente, `web` (site) e `link` (repositório). A imagem deve ser importada de `src/img/projetos/` no formato `.webp`, como já é feito nos projetos existentes.
- **Habilidades**: em `src/data/skills.ts`, cada grupo tem uma `key` (`mobile`, `backend`, `frontend`, `data` ou `tools`), um `path` e a lista de `skills` com nome, ícone (react-icons) e cor da marca.
- **Contatos**: em `src/data/contacts.ts`, cada item tem `key`, `label`, `value`, `href` e `external`.
- **Textos**: as chaves de tradução ficam em `src/i18n/pt.json` e `src/i18n/en.json`. Mantenha as mesmas chaves nos dois arquivos. O português é o idioma de fallback.
- **Imagens de projetos**: coloque o arquivo `.webp` em `src/img/projetos/` e importe-o em `src/data/projects.ts`.

## Contato

- E-mail: [joaopiresmachadonunes@gmail.com](mailto:joaopiresmachadonunes@gmail.com)
- LinkedIn: [linkedin.com/in/joão-pires](https://www.linkedin.com/in/jo%C3%A3o-pires-088452211/)
- GitHub: [github.com/joaolouko](https://github.com/joaolouko)
