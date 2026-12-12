# InvestWise

InvestWise is a learning-oriented Indian equity portfolio management platform. It contains two separate Next.js applications backed by one Node.js/Express API:

- **Portfolio Builder** (`apps/portfolio-web`, port 3000): stock catalogue, portfolio API foundation and transaction ledger.
- **Learn Investing** (`apps/learn-web`, port 3001): structured beginner-to-intermediate investing curriculum.
- **API** (`services/api`, port 4000): authentication, stock catalogue and portfolio/transaction endpoints.
- **Infrastructure**: PostgreSQL and Redis via Docker Compose.

> **Important:** This starter uses illustrative demo prices. It does not connect to live NSE/BSE feeds, brokers, or execute trades. Do not use demo prices for investment decisions. Before redistributing exchange data, obtain the appropriate data licence and review provider terms.

## Prerequisites

- Node.js 20.11 or newer (Node 22 LTS recommended)
- npm 10+
- Docker Desktop
- Git
- VS Code
- Postman or Insomnia (optional)

## Setup

Clone the repository:

```bash
git clone https://github.com/Kushagrarai09/InvestWise.git
cd InvestWise
npm install
```

Create your environment file:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

**macOS/Linux**
```bash
cp .env.example .env
```

Change `JWT_ACCESS_SECRET` in `.env` to a long random secret (at least 32 characters). Never commit `.env`.

## Start PostgreSQL and Redis

```bash
docker compose up -d
docker compose ps
```

- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

## Initialize the database

```bash
npm run db:generate
npm run db:migrate -w @investwise/api -- --name init
npm run db:seed
```

The seed command inserts a small demonstration catalogue of Indian stocks. It does not insert official exchange prices.

## Run all applications

```bash
npm run dev
```

Open:

- Portfolio Builder: http://localhost:3000
- Learn Investing: http://localhost:3001
- API health: http://localhost:4000/health
- Stock catalogue: http://localhost:4000/api/stocks

Or run services individually:

```bash
npm run dev:api
npm run dev:portfolio
npm run dev:learn
```

## API quick start

Register:

```http
POST http://localhost:4000/api/auth/register
Content-Type: application/json

{
  "name": "Demo Investor",
  "email": "demo@example.com",
  "password": "change-this-password-123"
}
```

Login:

```http
POST http://localhost:4000/api/auth/login
Content-Type: application/json

{
  "email": "demo@example.com",
  "password": "change-this-password-123"
}
```

Use the returned `accessToken` as a Bearer token for protected portfolio routes.

Create a portfolio:

```http
POST http://localhost:4000/api/portfolios
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json

{
  "name": "Long Term Portfolio",
  "description": "Learning portfolio"
}
```

Add a buy transaction (replace `PORTFOLIO_ID`):

```http
POST http://localhost:4000/api/portfolios/PORTFOLIO_ID/transactions
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json

{
  "symbol": "RELIANCE",
  "type": "BUY",
  "quantity": 10,
  "price": 1200,
  "charges": 10
}
```

Read holdings:

```http
GET http://localhost:4000/api/portfolios/PORTFOLIO_ID/holdings
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Implemented foundation

- Monorepo and npm workspaces
- Two separate Next.js apps
- Express + TypeScript API
- PostgreSQL Prisma schema
- Docker Compose for PostgreSQL and Redis
- Password hashing and JWT access-token authentication
- Seed stock catalogue
- Stock listing and detail endpoints
- User-scoped portfolio creation, listing and detail
- Buy/sell transaction endpoint with oversell guard
- Holdings derived from the transaction ledger using weighted-average cost
- Beginner learning curriculum landing page

## Not implemented yet

- Live NSE/BSE or vendor market-data integration
- Real-time quotes and historical price charts
- XIRR/CAGR and benchmark analytics
- Full refresh-token/session rotation and password reset
- Broker statement import
- Corporate-action and tax-lot accounting
- Learning progress persistence and quiz engine
- Paper-trading engine
- AI assistant and RAG
- Production deployment, monitoring and comprehensive automated tests

These are future milestones, not features to assume are already working.

## Architecture and learning order

Read [docs/learning-guide.md](docs/learning-guide.md) and follow this sequence:

1. Understand the monorepo and how the three apps run.
2. Follow registration/login through route, validation, database and JWT.
3. Understand Prisma relations and migrations.
4. Follow portfolio creation and user ownership checks.
5. Trace BUY and SELL transactions through the ledger.
6. Add a licensed market-data provider adapter with rate-limit controls.
7. Implement valuation, returns and risk analytics with tests.
8. Add persisted learning progress and quizzes.
9. Add a virtual portfolio simulator.
10. Add AI explanations grounded in verified application data.

## Financial calculation caveats

The starter holdings endpoint uses weighted-average cost as an educational baseline. A production portfolio engine must define accounting and reporting policies for fees, taxes, dividends, splits, bonus issues, rights issues, mergers, currency, settlement and adjusted historical prices. XIRR requires dated cash flows; it is not the same as simple percentage return.

## Security notes

- Use HTTPS in production.
- Keep secrets server-side and rotate them if exposed.
- Add rate limits, email verification, password reset and refresh-token rotation before public launch.
- Enforce user ownership in every portfolio query.
- Use decimal-safe calculations and test rounding.
- Add audit logs and backups.
- Do not connect real trading execution without separate security, legal and regulatory review.

## License

Choose a license before making the repository public. Confirm that all data, dependencies and future market-data providers permit your intended use.
