# Chicago Community Portal - Portal de Energia Comunitária

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwind-css)

Portal interativo para visualização e análise de dados de consumo energético de Chicago (2010), oferecendo dashboards intuitivos, tabelas filtráveis e visualizações detalhadas por área comunitária e tipo de edifício.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Stack Tecnológica](#stack-tecnológica)
- [Decisões Arquiteturais](#decisões-arquiteturais)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Padrões de Código](#padrões-de-código)

## 🎯 Sobre o Projeto

Este portal foi desenvolvido para democratizar o acesso aos dados de consumo energético de Chicago, permitindo que cidadãos, pesquisadores e gestores públicos explorem padrões de consumo de eletricidade e gás natural através de visualizações interativas.

### Fonte de Dados

Os dados são consumidos da [Chicago Energy Usage 2010 API](https://data.cityofchicago.org/) via protocolo SODA (Socrata Open Data API), garantindo informações oficiais e atualizadas sobre:

- Consumo mensal de eletricidade (kWh)
- Consumo mensal de gás natural (Therms)
- Dados demográficos por census block
- Características dos edifícios por área comunitária

## 🛠️ Stack Tecnológica

### Framework & Runtime

- **Next.js 16.1.6** - App Router com Server Components
- **React 19.2.3** - Biblioteca UI com suporte a Server Components
- **TypeScript 5** - Type safety em todo o projeto

### Gerenciamento de Estado

- **Zustand 5.0** - State management leve e performático
  > **Decisão:** Zustand foi escolhido em vez de Redux/Context API pela simplicidade da API, ausência de boilerplate, performance superior com atualizações granulares e bundle size menor (~1KB). Ideal para gerenciar filtros, paginação e estado de UI.

### Data Fetching & Cache

- **TanStack Query (React Query) 5.90** - Server state management
  > **Decisão:** React Query gerencia cache, refetching, estados de loading/error e sincronização automática com a API. Elimina a necessidade de gerenciar manualmente estados assíncronos e otimiza requests com cache inteligente.

### UI & Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Componentes acessíveis e sem estilo
- **shadcn/ui** - Sistema de componentes baseado em Radix
- **Lucide React** - Ícones consistentes e modernos
- **Recharts 3.7** - Biblioteca de gráficos declarativa

> **Decisão de UI:** A combinação Tailwind + Radix + shadcn oferece:
>
> - Acessibilidade nativa (ARIA, keyboard navigation)
> - Customização completa via Tailwind
> - Componentes prontos mas ownership do código
> - Performance superior (CSS atômico + tree-shaking)

### Tooling

- **ESLint 9** - Linting com regras Next.js
- **PostCSS** - Processamento CSS para Tailwind

## 🏗️ Decisões Arquiteturais

### 1. Arquitetura de Pastas por Funcionalidade

```
app/                    # Rotas do Next.js (App Router)
components/             # Componentes organizados por contexto
  ├── dashboard/        # Componentes específicos do dashboard
  ├── listing/          # Componentes da tabela/listagem
  ├── detail/           # Componentes de detalhamento
  ├── layout/           # Componentes de layout global
  └── ui/               # Componentes base (shadcn)
lib/                    # Lógica de negócio e utilities
  ├── api/              # Camada de comunicação com APIs
  ├── types/            # Definições TypeScript
  └── utils/            # Funções auxiliares
hooks/                  # Custom React Hooks
store/                  # Gerenciamento de estado global
```

> **Justificativa:** Organização por contexto de negócio facilita manutenção e escalabilidade. Componentes `ui/` são reutilizáveis globalmente, enquanto `dashboard/`, `listing/` e `detail/` encapsulam lógica específica.

### 2. Camada de API Tipada

A camada `lib/api/chicago-energy.ts` abstrai completamente a comunicação com a API SODA:

- **Normalização de dados:** Converte registros brutos em tipos TypeScript estruturados
- **Query building:** Constrói filtros SODA de forma type-safe
- **Tradução:** Traduz termos técnicos para português brasileiro

> **Justificativa:** Isola a complexidade da API externa. Mudanças na API ou adoção de outra fonte requerem alterações apenas nesta camada.

### 3. Separação de Concerns: Hooks vs Store

- **Zustand Store (`use-energy-store.ts`):** Gerencia estado síncrono da UI
  - Filtros ativos (search, buildingType, etc.)
  - Paginação (offset, limit)
  - UI state (modal aberto, registro selecionado)

- **React Query Hooks (`use-energy-data.ts`):** Gerencia estado assíncrono de servidor
  - Fetching de dados
  - Cache e invalidação
  - Estados de loading/error

> **Justificativa:** Separação clara de responsabilidades. Store não deve conter dados assíncronos que pertencem ao servidor. React Query é a única fonte de verdade para dados remotos.

### 4. Componentes Client vs Server

O projeto utiliza **Client Components** (`'use client'`) para páginas principais devido à natureza interativa:

- Filtros dinâmicos em tempo real
- Gráficos interativos (Recharts)
- Modals e sheets com animações

> **Justificativa:** Embora Next.js 16 favoreça Server Components, dashboards interativos se beneficiam de renderização no cliente para responsividade imediata. Dados são pre-fetched via React Query para otimizar a renderização inicial.

### 5. Sistema de Design Consistente

- **Design Tokens:** Cores, espaçamentos e tipografia definidos no `tailwind.config.ts`
- **Modo Escuro:** Suporte nativo via CSS variables
- **Componentes Compostos:** Padrão de composição para flexibilidade

> **Justificativa:** Design tokens centralizam decisões visuais, facilitando temas e rebranding. Composição permite customização sem prop drilling.

## 📁 Estrutura do Projeto

```
chicago-community-portal/
│
├── app/                          # Next.js App Router
│   ├── page.tsx                  # 🏠 Dashboard principal
│   ├── listing/page.tsx          # 📊 Tabela de registros
│   ├── layout.tsx                # Layout global
│   ├── not-found.tsx             # Página 404
│   └── globals.css               # Estilos globais + Tailwind
│
├── components/
│   ├── dashboard/                # 📈 Componentes do Dashboard
│   │   ├── kpi-cards.tsx         # Cards de KPIs principais
│   │   ├── top-buildings-chart.tsx        # Gráfico de top edifícios
│   │   ├── building-type-donut.tsx        # Gráfico donut por tipo
│   │   ├── community-area-chart.tsx       # Gráfico por área
│   │   └── quick-links.tsx       # Links rápidos de navegação
│   │
│   ├── listing/                  # 📋 Componentes da Listagem
│   │   ├── energy-table.tsx      # Tabela de dados
│   │   ├── energy-filters.tsx    # Barra de filtros
│   │   └── pagination.tsx        # Controles de paginação
│   │
│   ├── detail/                   # 🔍 Componentes de Detalhamento
│   │   ├── record-detail-sheet.tsx        # Modal de detalhes
│   │   └── monthly-chart.tsx     # Gráfico mensal
│   │
│   ├── layout/
│   │   └── app-header.tsx        # Header da aplicação
│   │
│   ├── providers/
│   │   └── query-provider.tsx    # Provider do React Query
│   │
│   └── ui/                       # 🎨 Componentes Base (shadcn)
│       ├── button.tsx
│       ├── card.tsx
│       ├── sheet.tsx
│       ├── table.tsx
│       └── ... (demais componentes)
│
├── lib/
│   ├── api/
│   │   └── chicago-energy.ts     # Client da API SODA
│   ├── types/
│   │   └── energy.ts             # Tipos TypeScript do domínio
│   ├── translations.ts           # Traduções PT-BR
│   └── utils.ts                  # Utilities (cn, etc.)
│
├── hooks/
│   └── use-energy-data.ts        # Custom hooks com React Query
│
├── store/
│   └── use-energy-store.ts       # Zustand store
│
├── public/                       # Assets estáticos
│
├── next.config.ts                # Configuração Next.js
├── tailwind.config.ts            # Configuração Tailwind
├── tsconfig.json                 # Configuração TypeScript
├── components.json               # Configuração shadcn
└── package.json
```

## ✨ Funcionalidades

### Dashboard Principal (`/`)

- **KPIs Globais:** Total de kWh, Therms, contas e média de consumo
- **Top 10 Edifícios:** Ranking de consumo por tipo de edifício
- **Distribuição por Tipo:** Gráfico donut de consumo por tipo
- **Consumo por Área:** Gráfico de barras horizontais por área comunitária
- **Quick Links:** Navegação rápida para tipos de edifício

### Listagem de Registros (`/listing`)

- **Tabela Interativa:** Exibição de todos os registros com scroll horizontal
- **Filtros Dinâmicos:**
  - Busca por nome de área comunitária
  - Filtro por tipo de edifício
  - Filtro por subtipo de edifício
  - Filtro por área comunitária específica
- **Ordenação:** Clique nos cabeçalhos para ordenar (ASC/DESC)
- **Paginação:** Navegação por páginas com limite configurável
- **Detalhamento:** Clique em qualquer linha para ver detalhes completos

### Modal de Detalhes

- **KPIs do Registro:** kWh, Therms, contas e métricas específicas
- **Gráficos Mensais:** Visualização do consumo mês a mês (2010)
- **Dados Demográficos:** População, unidades, idade dos edifícios
- **Estatísticas Descritivas:** Média, mínimo, máximo e desvio padrão

## 🚀 Instalação

### Pré-requisitos

- Node.js 20+ (recomendado: 20.11+)
- npm, yarn, pnpm ou bun

### Passo a Passo

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/seu-usuario/chicago-community-portal.git
   cd chicago-community-portal
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**

   Crie um arquivo `.env.local` na raiz do projeto:

   ```env
   NEXT_PUBLIC_API_BASE_URL=https://data.cityofchicago.org/resource/8yq3-m6wp.json
   ```

4. **Inicie o servidor de desenvolvimento:**

   ```bash
   npm run dev
   ```

5. **Acesse a aplicação:**

   Abra [http://localhost:3000](http://localhost:3000) no navegador.

## ⚙️ Configuração

### Variáveis de Ambiente

| Variável                   | Descrição                       | Obrigatória | Padrão |
| -------------------------- | ------------------------------- | ----------- | ------ |
| `NEXT_PUBLIC_API_BASE_URL` | URL base da API SODA de Chicago | ✅          | -      |

> **Nota:** Variáveis com prefixo `NEXT_PUBLIC_` são expostas no bundle do cliente.

### Customização de Tema

Edite `tailwind.config.ts` para personalizar cores, fontes e breakpoints:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        primary: { ... },  // Cor principal
        accent: { ... },   // Cor de acento
      }
    }
  }
}
```

## 📜 Scripts Disponíveis

| Script    | Comando         | Descrição                                       |
| --------- | --------------- | ----------------------------------------------- |
| **dev**   | `npm run dev`   | Inicia servidor de desenvolvimento (porta 3000) |
| **build** | `npm run build` | Cria build otimizado para produção              |
| **start** | `npm run start` | Inicia servidor de produção (requer build)      |
| **lint**  | `npm run lint`  | Executa ESLint para checar código               |

### Exemplos de Uso

```bash
# Desenvolvimento
npm run dev

# Build e deploy
npm run build
npm run start

# Lint antes de commit
npm run lint
```

## 📐 Padrões de Código

### Convenções TypeScript

- **Tipos explícitos** para props de componentes
- **Interfaces** para objetos complexos
- **Type aliases** para unions e tipos utilitários
- **Evitar `any`** - usar `unknown` quando tipo for realmente desconhecido

### Nomenclatura

| Elemento         | Padrão                    | Exemplo            |
| ---------------- | ------------------------- | ------------------ |
| Componentes      | PascalCase                | `EnergyTable`      |
| Hooks            | camelCase + prefixo `use` | `useEnergyData`    |
| Tipos/Interfaces | PascalCase                | `EnergyRecord`     |
| Funções          | camelCase                 | `normalizeRecord`  |
| Constantes       | UPPER_SNAKE_CASE          | `BASE_URL`         |
| Arquivos         | kebab-case                | `energy-table.tsx` |

### Estrutura de Componentes

```typescript
// 1. Imports de terceiros
import { useState } from 'react'

// 2. Imports locais
import { Button } from '@/components/ui/button'
import type { EnergyRecord } from '@/lib/types/energy'

// 3. Types/Interfaces
interface Props {
  data: EnergyRecord
}

// 4. Componente
export function Component({ data }: Props) {
  // a. Hooks
  const [state, setState] = useState()

  // b. Handlers
  const handleClick = () => {}

  // c. Derived state
  const computed = useMemo(() => {}, [])

  // d. Render
  return <div>...</div>
}
```

---
