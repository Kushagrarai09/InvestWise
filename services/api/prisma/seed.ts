import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const stocks = [
    { symbol: "RELIANCE", companyName: "Reliance Industries", exchange: "NSE", sector: "Energy" },
    { symbol: "TCS", companyName: "Tata Consultancy Services", exchange: "NSE", sector: "Information Technology" },
    { symbol: "HDFCBANK", companyName: "HDFC Bank", exchange: "NSE", sector: "Banking" },
    { symbol: "INFY", companyName: "Infosys", exchange: "NSE", sector: "Information Technology" },
    { symbol: "ICICIBANK", companyName: "ICICI Bank", exchange: "NSE", sector: "Banking" },
    { symbol: "ITC", companyName: "ITC Limited", exchange: "NSE", sector: "Consumer Goods" }
  ];
  for (const stock of stocks) {
    await prisma.stock.upsert({ where: { symbol: stock.symbol }, update: stock, create: stock });
  }
  console.log(`Seeded ${stocks.length} demo stocks.`);
}
main().catch(error => { console.error(error); process.exit(1); }).finally(async () => prisma.$disconnect());