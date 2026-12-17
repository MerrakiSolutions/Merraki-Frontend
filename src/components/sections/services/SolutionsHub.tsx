"use client";

import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";

const fadeUp = keyframes`from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; }`;

type Group = { title: string; items: [string, string][] };

const TRACKS: Record<"ecommerce" | "saas", { label: string; groups: Group[] }> = {
  ecommerce: {
    label: "Ecommerce brands",
    groups: [
      {
        title: "See your real numbers",
        items: [
          ["Daily P&L", "Store and marketplaces in one view, every morning"],
          ["Profit per order", "And your break-even ROAS"],
          ["SKU and channel profit", "Which products and channels actually make money"],
          ["Monthly reporting", "A clear summary and a CFO review call"],
        ],
      },
      {
        title: "Grow without leaks",
        items: [
          ["Marketing attribution", "Which channels really drive sales"],
          ["Retention and churn", "Repeat rate, subscriptions and LTV"],
          ["Opex and cost leakages", "Fees, vendors and tools you're overpaying for"],
          ["Budget vs actuals", "Catch overspend before month end"],
        ],
      },
      {
        title: "Plan cash and growth",
        items: [
          ["Cash flow forecast", "Daily cash and runway, weeks ahead"],
          ["Inventory planning", "Stock and purchase orders that don't trap cash"],
          ["Team and payroll costs", "Plan hires you can afford"],
          ["Financial model", "For fundraising or big decisions"],
        ],
      },
    ],
  },
  saas: {
    label: "SaaS companies",
    groups: [
      {
        title: "See your real numbers",
        items: [
          ["MRR and ARR dashboard", "New, expansion and churned revenue"],
          ["Monthly P&L", "Clean books and a monthly review"],
          ["Cohort retention", "How each cohort holds up over time"],
          ["Board and investor reporting", "A monthly pack investors trust"],
        ],
      },
      {
        title: "Grow efficiently",
        items: [
          ["CAC, LTV and payback", "By channel, so you know where to spend"],
          ["Marketing attribution", "Which campaigns bring paying customers"],
          ["Opex and SaaS spend", "Tools and vendors you're overpaying for"],
          ["Budget vs actuals", "Catch overspend before month end"],
        ],
      },
      {
        title: "Plan and raise",
        items: [
          ["Runway and burn", "How many months of cash you have"],
          ["Hiring plan", "Who to hire, and when you can afford it"],
          ["3-year financial model", "With scenarios that hold up in due diligence"],
          ["Valuation and pitch deck", "For your next round"],
        ],
      },
    ],
  },
};

const SERVICES = [
  { title: "Fractional CFO", text: "Your monthly finance partner.", price: "from $1,199 / month", href: "/fractional-cfo" },
  { title: "Profit Leak Audit", text: "Where your margin leaks, in 7 days.", price: "$499 fixed", href: "/daily-pnl" },
  { title: "Daily P&L setup", text: "Built once, run by your team.", price: "from $1,299", href: "/daily-pnl" },
  { title: "Financial model", text: "3 years, with scenarios.", price: "from $1,499", href: "/fundraising" },
  { title: "Valuation", text: "What your business is worth.", price: "from $999", href: "/fundraising" },
  { title: "Pitch deck", text: "Your story, backed by numbers.", price: "from $799", href: "/fundraising" },
];

export default function SolutionsHub() {
  const [track, setTrack] = useState<keyof typeof TRACKS>("ecommerce");
  const t = TRACKS[track];

  return (
    <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 11 } }}>
      <Box sx={{ maxWidth: 1040, mx: "auto" }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>SOLUTIONS</Typography>
          <Typography component="h1" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "2rem", md: "2.8rem" }, lineHeight: 1.1, color: NAVY, letterSpacing: "-0.025em" }}>
            Finance built around how you sell.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: INK, mt: 2, lineHeight: 1.6 }}>
            Your whole finance function, from daily numbers to fundraising. Pick your business to see what we cover.
          </Typography>

          {/* Switch */}
          <Box sx={{ display: "inline-flex", mt: 3.5, p: 0.5, background: "#fff", border: "1px solid #e3e8ef", borderRadius: "999px" }}>
            {(Object.keys(TRACKS) as (keyof typeof TRACKS)[]).map((k) => (
              <Box
                key={k}
                component="button"
                type="button"
                onClick={() => setTrack(k)}
                aria-pressed={track === k}
                sx={{
                  border: "none",
                  cursor: "pointer",
                  fontFamily: SANS,
                  fontSize: 14,
                  fontWeight: 600,
                  px: 2.5,
                  py: 1,
                  borderRadius: "999px",
                  background: track === k ? NAVY : "transparent",
                  color: track === k ? "#fff" : NAVY,
                  transition: "all .25s ease",
                }}
              >
                {TRACKS[k].label}
              </Box>
            ))}
          </Box>
        </Box>

        {/* What we do */}
        <Box
          key={track}
          sx={{
            mt: { xs: 4, md: 5 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0,1fr))" },
            gap: 2.5,
          }}
        >
          {t.groups.map((g, gi) => (
            <Box
              key={g.title}
              sx={{
                background: "#fff",
                border: "1px solid #e3e8ef",
                borderRadius: "18px",
                p: { xs: 3, md: 3.5 },
                animation: `${fadeUp} .5s cubic-bezier(.2,.8,.2,1) ${gi * 0.1}s both`,
              }}
            >
              <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, color: GREEN, mb: 0.75 }}>0{gi + 1}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: 19, fontWeight: 700, color: NAVY, letterSpacing: "-0.01em", mb: 2.5 }}>{g.title}</Typography>
              {g.items.map(([title, text], k) => (
                <Box key={title} sx={{ display: "flex", gap: 1.5, py: 1.4, borderTop: k ? "1px solid #edf0f4" : "none" }}>
                  <Box sx={{ mt: "3px", width: 16, height: 16, flexShrink: 0, borderRadius: "50%", background: "rgba(47,158,110,0.12)", color: GREEN, display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700 }}>✓</Box>
                  <Box>
                    <Typography sx={{ fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: NAVY, lineHeight: 1.35 }}>{title}</Typography>
                    <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, lineHeight: 1.45, mt: 0.25 }}>{text}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          ))}
        </Box>

        {/* All services */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: { xs: 7, md: 9 }, mb: 3 }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, whiteSpace: "nowrap" }}>ALL SERVICES</Typography>
          <Box sx={{ flex: 1, height: "1px", background: "#dfe5ee" }} />
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, minmax(0,1fr))" }, gap: 2 }}>
          {SERVICES.map((s) => (
            <Box
              key={s.title}
              component={Link}
              href={s.href}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                textDecoration: "none",
                background: "#fff",
                border: "1px solid #e3e8ef",
                borderRadius: "14px",
                p: 2.5,
                minHeight: 160,
                transition: "all .25s ease",
                "&:hover": { borderColor: GREEN, transform: "translateY(-4px)", boxShadow: "0 14px 30px rgba(27,43,66,0.08)" },
                "&:hover .arr": { transform: "translateX(4px)", color: GREEN },
              }}
            >
              <Box>
                <Typography sx={{ fontFamily: SANS, fontSize: 16, fontWeight: 700, color: NAVY, mb: 0.5 }}>{s.title}</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 13.5, color: INK, lineHeight: 1.5 }}>{s.text}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                <Typography sx={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY }}>{s.price}</Typography>
                <Box component="span" className="arr" sx={{ color: NAVY, transition: "all .25s" }}>→</Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Call */}
        <Box sx={{ textAlign: "center", mt: { xs: 7, md: 9 } }}>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 18, md: 20 }, fontWeight: 700, color: NAVY }}>Not sure where to start?</Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, mt: 0.75 }}>Tell us about your business and we&apos;ll point you to the right fit.</Typography>
          <Button
            component={Link}
            href="/book-consultation"
            sx={{ mt: 2.5, fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 15, borderRadius: "10px", px: 3.5, py: 1.25, background: NAVY, color: "#fff", "&:hover": { background: "#14213a" } }}
          >
            Book a Free Call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
