# InvestWise: End-to-End Learning Guide

## Product boundaries

InvestWise has two separate user-facing applications: Portfolio Builder records user transactions and derives holdings; Learn teaches investing concepts and practice exercises. Both use a shared API and identity model. Start with a modular monolith; split services only when operational needs justify it.

## Request lifecycle

1. Browser sends an HTTP request with an access token.
2. Express authentication middleware verifies token signature and expiry.
3. Route validates input using Zod.
4. Business logic checks portfolio ownership and transaction rules.
5. Prisma reads or writes PostgreSQL.
6. API returns JSON.
7. Frontend renders the response.

## Transaction ledger

The ledger is the source of truth. BUY increases units and acquisition cost. SELL decreases units and removes cost basis using a stated accounting method. Corporate actions can change units/cost basis; dividends are separate cash flows. The starter's weighted-average-cost logic is educational and not a complete tax/accounting implementation. Concurrency-safe sell checks and a dedicated tested domain service should be added next.

## Market data adapter

Define provider-neutral methods such as getQuote(symbol), getHistoricalPrices(symbol, from, to), and getFundamentals(symbol). Start with a demo adapter, then integrate a licensed vendor. Normalize symbols, timestamps, currencies and corporate-action adjustments. Do not scrape or redistribute exchange data without permission.

## Portfolio analytics sequence

1. Compute net quantity for each instrument.
2. Compute remaining cost basis.
3. Fetch the latest eligible market price and timestamp.
4. Market value = quantity × price.
5. Unrealized P&L = market value − remaining cost basis.
6. Compute realized P&L from matched sales and the selected cost-basis policy.
7. Calculate money-weighted XIRR or time-weighted return with a documented methodology.
8. Calculate risk metrics from appropriately sampled, adjusted return histories.

## Learning application sequence

Start with reviewed static lessons. Add course/lesson persistence, progress tracking and quizzes, then a virtual portfolio. Simulated transactions must never be routed to a broker.

## Next coding tasks

- Extract ledger calculations into tested domain services.
- Add transaction pagination and filtering.
- Implement refresh-token rotation and logout.
- Add a licensed market-data adapter and stale-price indicators.
- Add historical snapshots and benchmark analytics.
- Persist course progress and quizzes.
