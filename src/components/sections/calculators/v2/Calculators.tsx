"use client";

import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { CalcPage, Field, Headline, MiniChart, Stats, num, pct, shortUsd, usd, useTween, SANS } from "./CalcKit";
import { breakeven, ltv, margins, roas, runway, valuation } from "./calcMath";

function useForm<T extends Record<string, string>>(init: T) {
  const [f, setF] = useState(init);
  const bind = (k: keyof T) => ({ value: f[k], onChange: (v: string) => setF((p) => ({ ...p, [k]: v })) });
  return { f, bind };
}

const Note = ({ children }: { children: React.ReactNode }) => (
  <Typography sx={{ fontFamily: SANS, fontSize: 12.5, color: "rgba(255,255,255,0.6)", mt: 2.5, lineHeight: 1.55 }}>{children}</Typography>
);

/* ─────────────────────────── Runway ─────────────────────────── */
export function RunwayCalc() {
  const { f, bind } = useForm({ cash: "250000", revenue: "30000", expenses: "55000", revGrowth: "5", expGrowth: "2" });
  const r = runway({ cash: num(f.cash), revenue: num(f.revenue), expenses: num(f.expenses), revGrowth: num(f.revGrowth), expGrowth: num(f.expGrowth) });
  const shown = useTween(r.months ?? 0);

  const outOf = r.months !== null ? new Date(new Date().getFullYear(), new Date().getMonth() + Math.floor(r.months), 1) : null;
  const tone = r.months === null ? "good" : r.months < 6 ? "bad" : r.months < 12 ? "light" : "good";

  return (
    <CalcPage
      kicker="RUNWAY CALCULATOR"
      title="How many months of cash do you have?"
      intro="Enter your cash, monthly revenue and costs. See when cash runs out, including the effect of growth."
      inputs={
        <>
          <Field label="Cash in the bank" prefix="$" {...bind("cash")} />
          <Field label="Monthly revenue" prefix="$" {...bind("revenue")} />
          <Field label="Monthly expenses" prefix="$" hint="Everything you spend in a month: stock purchases, ads, shipping, team and tools." {...bind("expenses")} />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Field label="Revenue growth" suffix="% / month" {...bind("revGrowth")} />
            <Field label="Expense growth" suffix="% / month" {...bind("expGrowth")} />
          </Box>
        </>
      }
      results={
        <>
          <Headline
            label="Your runway"
            tone={tone}
            value={r.months === null ? "5+ years" : `${shown.toFixed(1)} months`}
            sub={
              r.months === null
                ? r.profitableMonth === 0
                  ? "You're already making more than you spend."
                  : `Cash never runs out. You turn profitable in month ${r.profitableMonth}.`
                : `Cash runs out around ${outOf!.toLocaleString("en-US", { month: "long", year: "numeric" })}.`
            }
          />
          <Stats
            items={[
              { label: r.netBurn >= 0 ? "Net burn today" : "Net profit today", value: `${usd(Math.abs(r.netBurn))}/mo` },
              { label: "Profitable from", value: r.profitableMonth === null ? "Not in 5 years" : r.profitableMonth === 0 ? "Now" : `Month ${r.profitableMonth}` },
              { label: "Cash at month 12", value: shortUsd(r.series[Math.min(12, r.series.length - 1)].cash) },
            ]}
          />
          <MiniChart data={r.series.map((s) => ({ x: s.m === 0 ? "Today" : `Month ${s.m}`, y: s.cash }))} caption="Cash balance" />
          {r.months !== null && r.months < 9 && <Note>Raising usually takes 4–6 months. With less than 9 months of cash, start planning now.</Note>}
        </>
      }
      explain={{
        title: "How to read your runway",
        points: [
          "Runway is how many months your cash lasts at your current burn. Burn is expenses minus revenue.",
          "For a store, big stock orders are the usual cash trap: plan them into your expenses, not just your margins.",
          "Growth changes everything: if revenue grows faster than costs, runway stretches, and you may never run out.",
          "Under 6 months is urgent. 12 to 18 months is a comfortable place to raise from.",
        ],
      }}
    />
  );
}

/* ─────────────────────────── Break-even ─────────────────────────── */
export function BreakevenCalc() {
  const { f, bind } = useForm({ price: "60", varCost: "33", fixed: "18000", units: "500", growth: "8" });
  const r = breakeven({ price: num(f.price), varCost: num(f.varCost), fixed: num(f.fixed), units: num(f.units), growth: num(f.growth) });
  const shown = useTween(r.beUnits !== null ? Math.ceil(r.beUnits) : 0);

  return (
    <CalcPage
      kicker="BREAK-EVEN CALCULATOR"
      title="How many orders do you need to break even?"
      intro="Enter your average order value, what each order costs you, and your monthly fixed costs. See the orders you need each month to cover everything."
      inputs={
        <>
          <Field label="Average order value" prefix="$" {...bind("price")} />
          <Field label="Cost per order" prefix="$" hint="Product cost, shipping, packaging, payment fees and ad spend per order." {...bind("varCost")} />
          <Field label="Monthly fixed costs" prefix="$" hint="Team, software, warehouse rent and other costs that don't change with orders." {...bind("fixed")} />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Field label="Orders now" suffix="/ month" {...bind("units")} />
            <Field label="Order growth" suffix="% / month" {...bind("growth")} />
          </Box>
        </>
      }
      results={
        r.beUnits === null ? (
          <Headline label="Break-even" tone="bad" value="Not possible" sub="Each order costs more than it brings in. Raise prices or cut the cost per order first." />
        ) : (
          <>
            <Headline
              label="Orders needed each month"
              value={Math.round(shown).toLocaleString("en-US")}
              tone={r.profitNow >= 0 ? "good" : "light"}
              sub={
                r.profitNow >= 0
                  ? `You're above break-even, making ${usd(r.profitNow)} a month.`
                  : r.monthsTo
                    ? `At your growth rate, you get there in month ${r.monthsTo}.`
                    : "At your growth rate, you don't get there within 2 years."
              }
            />
            <Stats
              items={[
                { label: "Break-even revenue", value: `${shortUsd(r.beRevenue!)}/mo` },
                { label: "Earned per order", value: usd(r.contrib, 2) },
                { label: "Contribution margin", value: pct(r.cm) },
              ]}
            />
            <MiniChart kind="bar" data={r.series.map((s) => ({ x: `Month ${s.m}`, y: s.profit }))} caption="Monthly profit or loss" />
          </>
        )
      }
      explain={{
        title: "How break-even works for a store",
        points: [
          "Each order earns its value minus everything it costs to fulfil and acquire. That's what's left per order.",
          "Break-even is when what's left across all orders covers your fixed costs for the month.",
          "To get there faster: raise AOV with bundles, cut shipping or ad cost per order, or keep fixed costs flat while you grow.",
        ],
      }}
    />
  );
}

/* ─────────────────────────── Profit margin ─────────────────────────── */
export function MarginCalc() {
  const { f, bind } = useForm({ revenue: "100000", product: "35000", shipping: "12000", marketing: "28000", opex: "15000", taxRate: "21" });
  const r = margins({ revenue: num(f.revenue), product: num(f.product), shipping: num(f.shipping), marketing: num(f.marketing), opex: num(f.opex), taxRate: num(f.taxRate) });
  const shown = useTween(r.nm);

  return (
    <CalcPage
      kicker="STORE PROFIT CALCULATOR"
      title="How much of every sale do you keep?"
      intro="Enter a month of sales and costs. See your gross margin, your margin after shipping and ads, and what's left at the end."
      inputs={
        <>
          <Field label="Revenue" prefix="$" hint="Sales after discounts and refunds." {...bind("revenue")} />
          <Field label="Product cost" prefix="$" hint="What you paid for the products you sold, including freight in." {...bind("product")} />
          <Field label="Shipping, fulfilment and fees" prefix="$" hint="Shipping, packaging, 3PL, payment and marketplace fees." {...bind("shipping")} />
          <Field label="Marketing and ads" prefix="$" {...bind("marketing")} />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Field label="Other operating costs" prefix="$" hint="Team, software, rent." {...bind("opex")} />
            <Field label="Tax rate" suffix="%" {...bind("taxRate")} />
          </Box>
        </>
      }
      results={
        <>
          <Headline label="Net profit margin" value={pct(shown)} tone={r.net >= 0 ? "good" : "bad"} sub={`You keep ${usd(r.net)} of ${usd(num(f.revenue))} in sales.`} />
          <Stats
            items={[
              { label: "Gross margin", value: pct(r.gm) },
              { label: "After shipping and ads", value: pct(r.cm) },
              { label: "Net profit", value: shortUsd(r.net) },
            ]}
          />
          <MiniChart
            kind="bar"
            data={[
              { x: "Sales", y: num(f.revenue) },
              { x: "Product", y: -num(f.product) },
              { x: "Shipping", y: -num(f.shipping) },
              { x: "Ads", y: -num(f.marketing) },
              { x: "Other", y: -num(f.opex) },
              { x: "Kept", y: r.net },
            ]}
            caption="Where each month's sales go"
          />
        </>
      }
      explain={{
        title: "The three margins that matter for a store",
        points: [
          "Gross margin is sales minus product cost. It shows how much room you have for everything else.",
          "Margin after shipping and ads (contribution margin) shows if each sale actually makes money. This is where most brands leak.",
          "Net margin is what's left after the team, tools and tax: what you actually keep.",
        ],
      }}
    />
  );
}

/* ─────────────────────────── Break-even ROAS ─────────────────────────── */
export function RoasCalc() {
  const { f, bind } = useForm({ aov: "60", cogs: "18", shipping: "8", feesPct: "5", returnsPct: "6", currentRoas: "2.5" });
  const r = roas({ aov: num(f.aov), cogs: num(f.cogs), shipping: num(f.shipping), feesPct: num(f.feesPct), returnsPct: num(f.returnsPct), currentRoas: num(f.currentRoas) });
  const shown = useTween(r.beRoas ?? 0);

  return (
    <CalcPage
      kicker="BREAK-EVEN ROAS CALCULATOR"
      title="What ROAS do your ads need to make money?"
      intro="Enter your order value and the costs on each order. See the ROAS where ads stop losing money, and what you earn at your current ROAS."
      inputs={
        <>
          <Field label="Average order value" prefix="$" {...bind("aov")} />
          <Field label="Product cost per order" prefix="$" {...bind("cogs")} />
          <Field label="Shipping and fulfilment per order" prefix="$" {...bind("shipping")} />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Field label="Payment and platform fees" suffix="%" {...bind("feesPct")} />
            <Field label="Returns and refunds" suffix="%" {...bind("returnsPct")} />
          </Box>
          <Field label="Your current ROAS" suffix="x" hint="Optional. Revenue from ads divided by ad spend." {...bind("currentRoas")} />
        </>
      }
      results={
        r.beRoas === null ? (
          <Headline label="Break-even ROAS" tone="bad" value="Not possible" sub="Each order loses money before ads. Fix price or costs first." />
        ) : (
          <>
            <Headline
              label="Your break-even ROAS"
              value={`${shown.toFixed(2)}x`}
              sub={`Below ${r.beRoas.toFixed(2)}x, every order from ads loses money.`}
            />
            <Stats
              items={[
                { label: "Left per order before ads", value: usd(r.contribution, 2) },
                { label: "Max you can pay per order", value: usd(r.maxCpa, 2) },
                {
                  label: "Profit per order at your ROAS",
                  value: r.profitAtCurrent === null ? "—" : usd(r.profitAtCurrent, 2),
                },
              ]}
            />
            {r.profitAtCurrent !== null && (
              <Box sx={{ mt: 3, p: 2, borderRadius: "12px", background: r.profitAtCurrent >= 0 ? "rgba(62,190,134,0.15)" : "rgba(255,138,138,0.15)" }}>
                <Typography sx={{ fontFamily: SANS, fontSize: 14.5, color: "#fff", lineHeight: 1.55 }}>
                  {r.profitAtCurrent >= 0
                    ? `At ${num(f.currentRoas)}x ROAS you make ${usd(r.profitAtCurrent, 2)} on every order from ads.`
                    : `At ${num(f.currentRoas)}x ROAS you lose ${usd(-r.profitAtCurrent, 2)} on every order from ads.`}
                </Typography>
              </Box>
            )}
            <MiniChart
              kind="bar"
              data={[
                { x: "Order", y: num(f.aov) },
                { x: "Product", y: -num(f.cogs) },
                { x: "Shipping", y: -num(f.shipping) },
                { x: "Fees", y: -r.fees },
                { x: "Returns", y: -r.lostToReturns },
                { x: "Left", y: r.contribution },
              ]}
              caption="Where each order's money goes"
            />
          </>
        )
      }
      explain={{
        title: "Why break-even ROAS matters",
        points: [
          "A 3x ROAS sounds good, but if product, shipping, fees and returns take most of the order, it can still lose money.",
          "Break-even ROAS is order value divided by what's left before ads. Scale only campaigns above it.",
          "Your real number changes by product and channel. A daily P&L tracks it for each one.",
        ],
      }}
    />
  );
}

/* ─────────────────────────── Valuation ─────────────────────────── */
export function ValuationCalc() {
  const { f, bind } = useForm({
    revenue: "2000000",
    growth: "30",
    margin: "15",
    years: "5",
    discount: "20",
    terminal: "3",
    ebitdaMultiple: "8",
    revenueMultiple: "2",
  });
  const r = valuation({
    revenue: num(f.revenue),
    growth: num(f.growth),
    margin: num(f.margin),
    years: num(f.years),
    discount: num(f.discount),
    terminal: num(f.terminal),
    ebitdaMultiple: num(f.ebitdaMultiple),
    revenueMultiple: num(f.revenueMultiple),
  });
  const lo = useTween(r.low ?? 0);
  const hi = useTween(r.high ?? 0);

  return (
    <CalcPage
      kicker="VALUATION CALCULATOR"
      title="What could your business be worth?"
      intro="A quick estimate using three common methods: discounted cash flow, a profit multiple and a revenue multiple."
      inputs={
        <>
          <Field label="Annual revenue (last 12 months)" prefix="$" {...bind("revenue")} />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Field label="Revenue growth" suffix="% / year" {...bind("growth")} />
            <Field label="EBITDA margin" suffix="%" hint="Profit before interest, tax and depreciation." {...bind("margin")} />
            <Field label="Discount rate" suffix="%" hint="Startups usually use 20–40%." {...bind("discount")} />
            <Field label="Long-term growth" suffix="%" hint="Usually 2–4%." {...bind("terminal")} />
            <Field label="EBITDA multiple" suffix="x" {...bind("ebitdaMultiple")} />
            <Field label="Revenue multiple" suffix="x" {...bind("revenueMultiple")} />
          </Box>
          <Field label="Forecast years" suffix="years" {...bind("years")} />
        </>
      }
      results={
        r.low === null ? (
          <Headline label="Estimated value" tone="bad" value="Not enough data" sub="Add revenue and at least one multiple, or a positive margin." />
        ) : (
          <>
            <Headline
              label="Estimated value range"
              value={r.low === r.high ? shortUsd(lo) : `${shortUsd(lo)} – ${shortUsd(hi)}`}
              sub="Based on the next 12 months and your assumptions."
            />
            <Stats
              items={[
                { label: "Discounted cash flow", value: r.dcf === null ? (r.valid ? "Needs profit" : "Check rates") : shortUsd(r.dcf) },
                { label: "EBITDA multiple", value: r.byEbitda === null ? "Needs profit" : shortUsd(r.byEbitda) },
                { label: "Revenue multiple", value: r.byRevenue === null ? "—" : shortUsd(r.byRevenue) },
              ]}
            />
            <MiniChart kind="bar" data={r.forecast.map((y) => ({ x: `Year ${y.y}`, y: y.revenue }))} caption="Revenue forecast" />
            {!r.valid && <Note>The discount rate must be higher than long-term growth for the cash flow method to work.</Note>}
            <Note>A rough estimate for planning, not a formal valuation. Multiples vary a lot by industry, size and growth.</Note>
          </>
        )
      }
      explain={{
        title: "How the three methods work",
        points: [
          "Discounted cash flow: future profits (after a 25% tax allowance), valued in today's money at your discount rate.",
          "EBITDA multiple: next year's profit times what similar businesses sell for. Only works once you're profitable.",
          "Revenue multiple: next year's revenue times a market multiple. Common for fast-growing and SaaS companies.",
        ],
      }}
    />
  );
}

/* ─────────────────────────── LTV vs CAC ─────────────────────────── */
export function LtvCalc() {
  const { f, bind } = useForm({ aov: "60", marginPct: "45", ordersPerYear: "2.5", years: "2", cac: "35" });
  const r = ltv({ aov: num(f.aov), marginPct: num(f.marginPct), ordersPerYear: num(f.ordersPerYear), years: num(f.years), cac: num(f.cac) });
  const shown = useTween(r.ratio ?? 0);
  const tone = r.ratio === null ? "light" : r.ratio >= 3 ? "good" : r.ratio < 1 ? "bad" : "light";

  return (
    <CalcPage
      kicker="CUSTOMER LTV CALCULATOR"
      title="Is a customer worth what you pay to get them?"
      intro="Enter your order value, margin, how often customers come back, and what you pay to acquire one. See lifetime value against acquisition cost."
      inputs={
        <>
          <Field label="Average order value" prefix="$" {...bind("aov")} />
          <Field label="Gross margin" suffix="%" hint="After product cost, shipping and fees." {...bind("marginPct")} />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Field label="Orders per customer" suffix="/ year" {...bind("ordersPerYear")} />
            <Field label="Customer stays for" suffix="years" {...bind("years")} />
          </Box>
          <Field label="Cost to acquire a customer (CAC)" prefix="$" hint="Ad spend divided by new customers." {...bind("cac")} />
        </>
      }
      results={
        <>
          <Headline
            label="LTV to CAC"
            tone={tone}
            value={r.ratio === null ? "—" : `${shown.toFixed(1)}x`}
            sub={
              r.ratio === null
                ? "Add your acquisition cost to compare."
                : r.ratio >= 3
                  ? "Healthy. Each customer brings back well over what you pay for them."
                  : r.ratio >= 1
                    ? "Thin. You earn back your acquisition cost, with little left over."
                    : "Each new customer loses money over their lifetime."
            }
          />
          <Stats
            items={[
              { label: "Lifetime profit per customer", value: usd(r.value, 0) },
              { label: "Profit per order", value: usd(r.profitPerOrder, 2) },
              { label: "Payback", value: r.paybackMonths === null ? "—" : r.paybackOrders! <= 1 ? "First order" : `${r.paybackMonths.toFixed(1)} months` },
            ]}
          />
          <MiniChart
            kind="bar"
            data={Array.from({ length: Math.max(1, Math.min(12, Math.round(num(f.ordersPerYear) * num(f.years)))) }, (_, k) => ({
              x: `Order ${k + 1}`,
              y: r.profitPerOrder * (k + 1) - num(f.cac),
            }))}
            caption="Profit from a customer after each order"
          />
        </>
      }
      explain={{
        title: "Why LTV vs CAC matters",
        points: [
          "LTV is the profit a customer brings over their whole time with you, not just the first order.",
          "A ratio of 3x or more is usually healthy. Under 1x means growth costs more than it earns.",
          "Repeat orders change everything: subscriptions, email and bundles often move LTV more than cheaper ads.",
        ],
      }}
    />
  );
}
