"use client";

import { Box, Typography } from "@mui/material";
import Link from "next/link";
import { GREEN, INK, NAVY, SANS } from "./CalcKit";

const CALCS = [
  { href: "/calculators/break-even-roas", tag: "Ads", title: "Break-even ROAS", text: "The ROAS your ads need before they make money, after product, shipping, fees and returns." },
  { href: "/calculators/margins", tag: "Profit", title: "Store profit", text: "Gross margin, margin after shipping and ads, and what you keep." },
  { href: "/calculators/ltv", tag: "Customers", title: "LTV vs CAC", text: "Whether a customer is worth what you pay to get them." },
  { href: "/calculators/breakeven", tag: "Orders", title: "Break-even orders", text: "Orders you need each month to cover every cost." },
  { href: "/calculators/runway", tag: "Cash", title: "Cash runway", text: "How many months of cash you have, with growth." },
  { href: "/calculators/valuation", tag: "Fundraising", title: "Valuation", text: "A quick value range using three methods." },
];

export default function CalculatorsHub() {
  return (
    <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 11 } }}>
      <Box sx={{ maxWidth: 1040, mx: "auto" }}>
        <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>FREE CALCULATORS</Typography>
          <Typography component="h1" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "2rem", md: "2.8rem" }, lineHeight: 1.1, color: NAVY, letterSpacing: "-0.025em" }}>
            Check your numbers in a minute.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: INK, mt: 2, lineHeight: 1.6 }}>
            Simple tools for ecommerce founders: ads, margins, customers and cash. No sign-up, results as you type.
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 6 }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, minmax(0,1fr))" }, gap: 2.5 }}>
          {CALCS.map((c, i) => (
            <Box
              key={c.href}
              component={Link}
              href={c.href}
              sx={{
                gridColumn: { md: i === 0 ? "span 2" : i === CALCS.length - 1 ? "span 3" : "auto" },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 190,
                textDecoration: "none",
                borderRadius: "18px",
                p: 3.5,
                background: i === 0 ? NAVY : "#fff",
                border: i === 0 ? "none" : "1px solid #e3e8ef",
                transition: "all .25s ease",
                "&:hover": { transform: "translateY(-4px)", boxShadow: "0 18px 40px rgba(27,43,66,0.12)", borderColor: GREEN },
                "&:hover .arr": { transform: "translateX(4px)" },
              }}
            >
              <Box>
                <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: i === 0 ? "#3EBE86" : GREEN }}>{c.tag.toUpperCase()}</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: { xs: 22, md: i === 0 ? 28 : 22 }, fontWeight: 700, color: i === 0 ? "#fff" : NAVY, mt: 1, letterSpacing: "-0.02em" }}>{c.title}</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 15, color: i === 0 ? "rgba(255,255,255,0.75)" : INK, mt: 0.75, lineHeight: 1.55 }}>{c.text}</Typography>
              </Box>
              <Typography sx={{ fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: i === 0 ? "#fff" : NAVY, mt: 2.5 }}>
                Open calculator{" "}
                <Box component="span" className="arr" sx={{ display: "inline-block", transition: "transform .25s" }}>→</Box>
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
