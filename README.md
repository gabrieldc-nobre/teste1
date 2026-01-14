# Gerenciador de Projetos

Sistema completo de gerenciamento de projetos com cronograma Gantt, dashboard analítico e visualização em flashcards.

## Funcionalidades

- 📊 Cronograma Gantt interativo com navegação por meses
- 📈 Dashboard com gráficos e estatísticas
- 🃏 Visualização em flashcards
- 📥 Importação/Exportação para Excel
- 👥 Gerenciamento de categorias e responsáveis
- 🔐 Sistema de permissões com dois níveis de acesso
- ⚙️ Configurações personalizáveis (títulos, logo)

## Senhas de Acesso

- **Swetxz**: Acesso total às configurações
- **Admin1**: Permite editar apenas observações e progresso das tarefas

## Instalação

```bash
# Clone o repositório
git clone [seu-repositorio]

# Instale as dependências
npm install

# Configure as variáveis de ambiente do Base44
# Crie um arquivo .env com suas credenciais

# Execute o projeto
npm run dev
```

## Estrutura do Projeto

```
/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── src/
│   ├── entities/        # Esquemas de dados
│   ├── pages/           # Páginas da aplicação
│   ├── components/      # Componentes reutilizáveis
│   └── Layout.jsx       # Layout principal
```

## Tecnologias

- React 18
- Vite
- TailwindCSS
- Recharts
- React Query
- Date-fns
- Base44 Backend

## Deploy no GitHub

1. Faça push do código para o GitHub
2. Configure as variáveis de ambiente no seu hosting
3. Execute `npm run build`
4. Deploy da pasta `dist`

## Suporte

Projeto desenvolvido com Base44 Platform.
