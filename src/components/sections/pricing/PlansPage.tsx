"use client";

import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import Link from "next/link";
import { PricingSection } from "@/components/sections/home/PricingSection";
import { Faq } from "@/components/sections/services/ServiceTemplate";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";

type Cell = boolean | string;
const ROWS: { label: string; v: [Cell, Cell, Cell] }[] = [
  { label: "Daily P&L or MRR dashboard", v: [true, true, true] },
  { label: "Profit per order, break-even ROAS or CAC, LTV and churn", v: [true, true, true] },
  { label: "Cash", v: ["Balance and burn", "Forecast and runway", "Forecast and runway"] },
  { label: "Budget vs actuals", v: [false, true, true] },
  { label: "Inventory or hiring plan", v: [false, true, true] },
  { label: "3-year financial model with scenarios", v: [false, false, true] },
  { label: "Fundraising support and investor reporting", v: [false, false, true] },
  { label: "Board-ready monthly pack", v: [false, false, true] },
  { label: "Calls", v: ["1 a month", "2 a month", "Weekly"] },
];

const FAQS = [
  { q: "Is there a minimum commitment?", a: "No. Plans run month to month. Pay yearly and you save 20%." },
  { q: "Can I change plans later?", a: "Yes. Move up when you're planning stock, hires or a raise, or step down when things are steady." },
  { q: "Can I start with a one-time project?", a: "Yes. You can start with a daily P&L setup, a financial model, a valuation or a pitch deck, and move to a monthly plan later. Ecommerce brands doing about $30k a month or more can also start with a $499 Profit Leak Audit: in 7 days we show where margin is leaking, the full fee counts toward a Daily P&L setup started within 30 days, and if we don't find a leak worth more than $499 a month, you get your money back." },
  { q: "What currency are the prices in?", a: "US dollars. The final price depends on your business size and how many platforms you sell on. We confirm it on the free call." },
];

function Mark({ c, dark }: { c: Cell; dark?: boolean }) {
  if (c === true) return <Box component="span" sx={{ color: dark ? "#3EBE86" : GREEN, fontWeight: 700, fontSize: 16 }}>✓</Box>;
  if (c === false) return <Box component="span" sx={{ color: "#c3cbd6", fontSize: 16 }}>–</Box>;
  return <>{c}</>;
}

const PLANS = ["Clarity", "Growth", "CFO Partner"];

/** Phone view of the comparison: pick a plan, see everything it includes. */
function MobileCompare() {
  const [sel, setSel] = useState(1);
  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0.5, p: 0.5, background: "#eef2f7", borderRadius: "12px", mb: 2 }}>
        {PLANS.map((p, i) => (
          <Box
            key={p}
            component="button"
            onClick={() => setSel(i)}
            sx={{
              border: 0,
              cursor: "pointer",
              borderRadius: "9px",
              py: 1.1,
              fontFamily: SANS,
              fontSize: 13.5,
              fontWeight: 700,
              color: sel === i ? "#fff" : NAVY,
              background: sel === i ? NAVY : "transparent",
              transition: "background .2s, color .2s",
            }}
          >
            {p}
          </Box>
        ))}
      </Box>
      <Box sx={{ border: "1px solid #e3e8ef", borderRadius: "16px", overflow: "hidden" }}>
        {ROWS.map((r, k) => (
          <Box key={r.label} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, px: 2, py: 1.6, borderTop: k ? "1px solid #edf0f4" : 0 }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 14, color: r.v[sel] === false ? "#9aa5b4" : NAVY, fontWeight: 600 }}>{r.label}</Typography>
            <Typography component="span" sx={{ fontFamily: SANS, fontSize: 13.5, color: INK, textAlign: "right", flexShrink: 0, maxWidth: "45%" }}>
              <Mark c={r.v[sel]} />
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function PlansPage() {
  return (
    <Box sx={{ background: "#fff" }}>
      <PricingSection asPage />

      {/* Comparison */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 1000, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>COMPARE</Typography>
            <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.3rem" }, lineHeight: 1.15, color: NAVY, letterSpacing: "-0.02em" }}>
              What&apos;s in each plan
            </Typography>
          </Box>
          <MobileCompare />
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Box sx={{ minWidth: 640, display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", border: "1px solid #e3e8ef", borderRadius: "18px", overflow: "hidden" }}>
              {["", "Clarity", "Growth", "CFO Partner"].map((h, i) => (
                <Box key={h || "blank"} sx={{ p: 2.25, fontFamily: SANS, fontSize: 15, fontWeight: 700, textAlign: i ? "center" : "left", color: i === 2 ? "#fff" : NAVY, background: i === 2 ? NAVY : "#f7f9fc" }}>
                  {h}
                </Box>
              ))}
              {ROWS.map((r) => (
                <Box key={r.label} sx={{ display: "contents" }}>
                  <Box sx={{ p: 2, fontFamily: SANS, fontSize: 14, fontWeight: 600, color: NAVY, borderTop: "1px solid #edf0f4" }}>{r.label}</Box>
                  {r.v.map((c, i) => (
                    <Box
                      key={i}
                      sx={{
                        p: 2,
                        fontFamily: SANS,
                        fontSize: 14,
                        textAlign: "center",
                        color: i === 1 ? NAVY : INK,
                        fontWeight: i === 1 ? 600 : 400,
                        background: i === 1 ? "rgba(47,158,110,0.07)" : "transparent",
                        borderTop: i === 1 ? "1px solid #e1efe8" : "1px solid #edf0f4",
                      }}
                    >
                      <Mark c={c} />
                    </Box>
                  ))}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* FAQ */}
      <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 760, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>QUESTIONS</Typography>
            <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.3rem" }, lineHeight: 1.15, color: NAVY, letterSpacing: "-0.02em" }}>
              About plans and pricing
            </Typography>
          </Box>
          <Box sx={{ borderBottom: "1px solid #e3e8ef" }}>
            {FAQS.map((f) => (
              <Faq key={f.q} {...f} />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Call */}
      <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 4 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", borderRadius: { xs: "20px", md: "28px" }, background: NAVY, textAlign: "center", px: 3, py: { xs: 7, md: 9 } }}>
          <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.6rem", md: "2.3rem" }, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Not sure which plan fits?
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: "rgba(255,255,255,0.72)", mt: 1.5 }}>Tell us about your business on a free 30-minute call. We&apos;ll recommend one.</Typography>
          <Button
            component={Link}
            href="/book-consultation"
            sx={{ mt: 3.5, fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 15, borderRadius: "10px", px: 3.5, py: 1.25, background: "#fff", color: NAVY, "&:hover": { background: "#e8eef5" } }}
          >
            Book a Free Call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
