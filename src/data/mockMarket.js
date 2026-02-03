// src/data/mockMarket.js

export const topbarTickers = [
  { symbol: "BTC", price: 52340, change: 1.24 },
  { symbol: "ETH", price: 2890, change: -0.62 },
  { symbol: "SOL", price: 112.4, change: 2.15 },
  { symbol: "AAPL", price: 189.2, change: 0.35 },
];

export const marketRows = [
  {
    rank: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: "$64,210.32",
    h1: "+0.12%",
    h24: "+2.45%",
    marketCap: "$1.2T",
    volume: "$34.2B",
    trend: "up",
  },
  {
    rank: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,450.12",
    h1: "-0.45%",
    h24: "+1.12%",
    marketCap: "$415.8B",
    volume: "$18.9B",
    trend: "up",
  },
  {
    rank: 3,
    name: "Tether",
    symbol: "USDT",
    price: "$1.00",
    h1: "0.00%",
    h24: "-0.01%",
    marketCap: "$102.4B",
    volume: "$54.1B",
    trend: "flat",
  },
];
