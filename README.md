# GraficoAI — Market Dashboard

Dashboard de mercado inspirado no layout enviado, construído com **Next.js 16 (App Router)**, **React 19** e **Tailwind CSS 4**.

![Preview](./docs/preview.png)

## O que está incluído

- App SaaS plano em tela cheia (sem card ou imagem de fundo), com cabeçalho, navegação e conteúdo dentro de um container de 1280px.
- Cabeçalho com logo, busca global (atalho `⌘ K` / `Ctrl K`), avatar e atalho de atividade.
- Navegação com 7 seções funcionais:

| Seção | Conteúdo e interações |
| --- | --- |
| **Watchlist** | Listas Primary / Delta SG / Delta Sea / Delta USA, tabela de empresas com preço, variação, market cap e net income, busca instantânea e estado vazio. |
| **Markets** | Índices com sparklines, top movers (Gainers / Losers / Most active) e desempenho por setor. |
| **Calendar** | Agenda semanal de earnings, dados econômicos e dividendos, com navegação entre semanas, filtro por categoria e botão para adicionar/remover eventos. |
| **Commodities** | Destaques de ouro, WTI e Brent, filtro por categoria (Energy, Metals, Agriculture) e tabela com variação, faixa de 52 semanas e YTD. |
| **Crypto** | Indicadores de mercado, ordenação por market cap / 24h / 7d e tabela de criptomoedas com sparklines. |
| **Forex** | Conversor de moedas interativo (com troca de moedas) e tabela de pares com variação, spread e faixa do dia. |
| **Economy** | Cartões de indicadores, gráfico por série (GDP, CPI, Unemployment), política de juros dos bancos centrais e visão por país. |

- A busca do cabeçalho filtra a seção ativa (empresas na Watchlist, ativos em Commodities/Crypto/Forex, eventos no Calendar e países em Economy).
- Botão flutuante **Lisa**, com painel de sugestões.
- Layout responsivo: colunas secundárias são ocultadas em telas menores.

## Como rodar

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

Para conferir o build de produção:

```bash
npm run build
npm start
```

## Estrutura

```
app/
  layout.tsx            Fontes (Inter + Geist Mono), metadata e favicon
  page.tsx              Shell plano em tela cheia + botão Lisa
  globals.css           Tailwind + ajustes globais
components/
  dashboard.tsx         Cabeçalho, busca, navegação e troca de seções
  lisa.tsx              Assistente flutuante
  ui.tsx                Componentes compartilhados (Section, Panel, Delta, Sparkline, etc.)
  sections/
    watchlist.tsx       Tabela da watchlist
    markets.tsx         Índices, top movers e setores
    calendar.tsx        Agenda semanal
    commodities.tsx     Futuros de commodities
    crypto.tsx          Criptomoedas
    forex.tsx           Conversor e pares de moedas
    economy.tsx         Indicadores macroeconômicos
lib/
  watchlist.ts          Tipos e dados das empresas e listas
  market-data.ts        Dados de índices, setores, commodities, cripto, forex, calendário e economia
public/
  avatar.jpg            Avatar do usuário
  logos/                Logos das empresas e criptomoedas
```

Todos os dados são fictícios e ficam em `lib/watchlist.ts` e `lib/market-data.ts` — basta editar esses arquivos (ou trocar por uma API) para atualizar o app.
