// Pure calculation functions for the calculators. Kept separate so they can be tested.

export function runway(i: { cash: number; revenue: number; expenses: number; revGrowth: number; expGrowth: number }) {
  const g = i.revGrowth / 100;
  const e = i.expGrowth / 100;
  const series: { m: number; cash: number }[] = [{ m: 0, cash: i.cash }];
  let cash = i.cash;
  let months: number | null = null;
  let profitableMonth: number | null = i.revenue >= i.expenses ? 0 : null;
  for (let m = 1; profitableMonth === null && m <= 60; m++) {
    if (i.revenue * Math.pow(1 + g, m - 1) >= i.expenses * Math.pow(1 + e, m - 1)) profitableMonth = m;
  }

  for (let m = 1; m <= 60; m++) {
    const rev = i.revenue * Math.pow(1 + g, m - 1);
    const exp = i.expenses * Math.pow(1 + e, m - 1);
    const net = rev - exp;
    if (months === null && cash + net <= 0) {
      months = m - 1 + (net < 0 ? cash / -net : 0);
      cash = 0;
      series.push({ m, cash: 0 });
      break;
    }
    cash += net;
    series.push({ m, cash });
  }
  const show = months !== null ? Math.min(series.length, 61) : Math.min(series.length, 37);
  return { netBurn: i.expenses - i.revenue, months, profitableMonth, series: series.slice(0, show) };
}

export function breakeven(i: { price: number; varCost: number; fixed: number; units: number; growth: number }) {
  const contrib = i.price - i.varCost;
  const cm = i.price > 0 ? (contrib / i.price) * 100 : 0;
  const beUnits = contrib > 0 ? i.fixed / contrib : null;
  const beRevenue = beUnits !== null ? beUnits * i.price : null;
  const profitNow = i.units * contrib - i.fixed;
  let monthsTo: number | null = null;
  const series: { m: number; profit: number }[] = [];
  for (let m = 1; m <= 24; m++) {
    const u = i.units * Math.pow(1 + i.growth / 100, m - 1);
    const p = u * contrib - i.fixed;
    if (monthsTo === null && beUnits !== null && u >= beUnits) monthsTo = m;
    series.push({ m, profit: p });
  }
  return { contrib, cm, beUnits, beRevenue, profitNow, monthsTo, series };
}

export function margins(i: { revenue: number; product: number; shipping: number; marketing: number; opex: number; taxRate: number }) {
  const gross = i.revenue - i.product;
  const contribution = gross - i.shipping - i.marketing;
  const operating = contribution - i.opex;
  const tax = operating > 0 ? (operating * i.taxRate) / 100 : 0;
  const net = operating - tax;
  const m = (x: number) => (i.revenue > 0 ? (x / i.revenue) * 100 : 0);
  return { gross, contribution, operating, tax, net, gm: m(gross), cm: m(contribution), nm: m(net) };
}

export function ltv(i: { aov: number; marginPct: number; ordersPerYear: number; years: number; cac: number }) {
  const profitPerOrder = (i.aov * i.marginPct) / 100;
  const value = profitPerOrder * i.ordersPerYear * i.years;
  const ratio = i.cac > 0 ? value / i.cac : null;
  const paybackOrders = profitPerOrder > 0 ? i.cac / profitPerOrder : null;
  const paybackMonths = paybackOrders !== null && i.ordersPerYear > 0 ? (paybackOrders / i.ordersPerYear) * 12 : null;
  return { profitPerOrder, value, ratio, paybackOrders, paybackMonths };
}

export function roas(i: { aov: number; cogs: number; shipping: number; feesPct: number; returnsPct: number; currentRoas: number }) {
  const lostToReturns = (i.aov * i.returnsPct) / 100;
  const fees = (i.aov * i.feesPct) / 100;
  const contribution = i.aov - lostToReturns - fees - i.cogs - i.shipping;
  const beRoas = contribution > 0 ? i.aov / contribution : null;
  const adCost = i.currentRoas > 0 ? i.aov / i.currentRoas : null;
  const profitAtCurrent = adCost !== null ? contribution - adCost : null;
  return { lostToReturns, fees, contribution, beRoas, maxCpa: contribution, adCost, profitAtCurrent };
}

export function valuation(i: {
  revenue: number;
  growth: number;
  margin: number;
  years: number;
  discount: number;
  terminal: number;
  ebitdaMultiple: number;
  revenueMultiple: number;
}) {
  const TAX = 0.25; // simple cash-flow proxy: EBITDA after a 25% tax haircut
  const r = i.discount / 100;
  const g = i.terminal / 100;
  const n = Math.max(1, Math.min(10, Math.round(i.years)));
  let pv = 0;
  let lastFcf = 0;
  const forecast: { y: number; revenue: number; ebitda: number }[] = [];
  for (let y = 1; y <= n; y++) {
    const rev = i.revenue * Math.pow(1 + i.growth / 100, y);
    const ebitda = (rev * i.margin) / 100;
    const fcf = ebitda * (1 - TAX);
    pv += fcf / Math.pow(1 + r, y);
    lastFcf = fcf;
    forecast.push({ y, revenue: rev, ebitda });
  }
  const valid = r > g;
  const tv = valid ? (lastFcf * (1 + g)) / (r - g) : 0;
  const dcf = valid && i.margin > 0 ? pv + tv / Math.pow(1 + r, n) : null;

  const nextRev = i.revenue * (1 + i.growth / 100);
  const nextEbitda = (nextRev * i.margin) / 100;
  const byEbitda = nextEbitda > 0 && i.ebitdaMultiple > 0 ? nextEbitda * i.ebitdaMultiple : null;
  const byRevenue = nextRev > 0 && i.revenueMultiple > 0 ? nextRev * i.revenueMultiple : null;

  const vals = [dcf, byEbitda, byRevenue].filter((v): v is number => v !== null && v > 0);
  const low = vals.length ? Math.min(...vals) : null;
  const high = vals.length ? Math.max(...vals) : null;
  return { dcf, byEbitda, byRevenue, low, high, valid, forecast };
}
