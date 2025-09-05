# Hypesoft – Frontend (React + Vite + TypeScript)

Interface web para **gestão de produtos e categorias**, com validação de formulários, filtros, destaque de **baixo estoque** e **dashboard** simples.

> Backend (.NET + MongoDB): https://github.com/LiviaFPrado/desafio-hypesoft

---

## ✨ Stack

- **React 18 + TypeScript** (Vite)
- **TailwindCSS + shadcn/ui** (UI consistente e responsiva)
- **TanStack Query (React Query)** (cache/estado de server)
- **React Hook Form + Zod** (formulários + validação)
- **Recharts** (gráficos do dashboard)
- **Vitest + Testing Library** (testes)
- **Axios** (cliente HTTP) ou `fetch` (conforme o projeto)

---

## 📦 Pré-requisitos

- **Node.js 18+** 
- Backend rodando localmente (**http://localhost:5000** por padrão)

---

## ▶️ Como rodar

Na pasta do **frontend**:

```bash
# instalar dependências
npm install

# criar o arquivo de variáveis a partir do exemplo
cp .env_sample .env

# edite o .env (veja abaixo) e então:
npm run dev
# ➜ http://localhost:5173
