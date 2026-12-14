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

const TRACKS = {
  ecommerce: {
    label: "Ecommerce brands",
    items: [
      { title: "Daily P&L", text: "Revenue, fees, ads and product costs across your store and marketplaces, every morning." },
      { title: "Unit economics", text: "Profit per order and break-even ROAS, so you know which ads actually pay back." },
      { title: "Cash and inventory", text: "A cash flow forecast and stock plan, so growth doesn't run you dry." },
      { title: "Monthly CFO review", text: "A call every month to turn the numbers into decisions." },
    ],
  },
  saas: {
    label: "SaaS companies",
    items: [
      { title: "MRR and churn", text: "MRR, churn and cohorts tracked in one place, updated every month." },
      { title: "Unit economics", text: "CAC, LTV and payback by channel, so you know where to spend." },
      { title: "Runway and burn", text: "How many months of cash you have, and what changes it." },
      { title: "Fundraising model", text: "A 3-year model and investor reporting that hold up in due diligence." },
    ],
  },
} as const;

const SERVICES = [
  { title: "Fractional CFO", text: "Your monthly finance partner.", price: "from $1,200 / month", href: "/VirtualCFO" },
  { title: "Daily P&L setup", text: "Built once, run by your team.", price: "from $1,300", href: "/DataAnalysis" },
  { title: "Financial model", text: "3 years, with scenarios.", price: "from $1,500", href: "/Financial-Modelling" },
  { title: "Valuation", text: "What your business is worth.", price: "from $1,000", href: "/Valuation" },
  { title: "Pitch deck", text: "Your story, backed by numbers.", price: "from $800", href: "/PitchDeck" },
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
            Pick your business to see what we do for it.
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
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, minmax(0,1fr))" },
            gap: 2,
          }}
        >
          {t.items.map((it, i) => (
            <Box
              key={it.title}
              sx={{
                background: "#fff",
                border: "1px solid #e3e8ef",
                borderRadius: "16px",
                p: 3,
                animation: `${fadeUp} .5s cubic-bezier(.2,.8,.2,1) ${i * 0.08}s both`,
              }}
            >
              <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, color: GREEN, mb: 1.5 }}>0{i + 1}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: 17, fontWeight: 700, color: NAVY, mb: 0.75 }}>{it.title}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, lineHeight: 1.55 }}>{it.text}</Typography>
            </Box>
          ))}
        </Box>

        {/* All services */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: { xs: 7, md: 9 }, mb: 3 }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, whiteSpace: "nowrap" }}>ALL SERVICES</Typography>
          <Box sx={{ flex: 1, height: "1px", background: "#dfe5ee" }} />
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(5, minmax(0,1fr))" }, gap: 2 }}>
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
