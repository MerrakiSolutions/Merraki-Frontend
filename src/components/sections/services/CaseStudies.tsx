"use client";

import { Box, Typography } from "@mui/material";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";

export type CaseStudy = {
  tag: string;
  brand: string;
  problem: string;
  built: string;
  outcome: string;
};

// Real client work. Brand names stay private, so each case is described by
// what the business is, not who it is.
export const PET_BRAND: CaseStudy = {
  tag: "MARKETPLACE P&L",
  brand: "Multi-brand pet products company selling on Amazon, Flipkart and quick commerce",
  problem:
    "Sales, ads, fees and tax sat in separate marketplace reports across several tax registrations, and the numbers never matched the accounting ledger.",
  built:
    "Marketplace dashboards for sales, ad performance, SKU profit and tax that refresh when a new monthly report is dropped into a folder, reconciled line by line to the books.",
  outcome:
    "One set of marketplace numbers the founder and the accountant both trust, with no rebuilding of the sheet each month.",
};

export const HOT_TUB_RETAILER: CaseStudy = {
  tag: "CASH BREAK-EVEN",
  brand: "US hot tub and sauna retailer selling through stores and trade shows",
  problem:
    "The P&L looked healthy, but supplier payments, freight and loan repayments made cash tight, and the margin on the P&L didn't reflect what each product really earned.",
  built:
    "A cash break-even model by product line, using true margins per product, with freight treated as a pass-through and loan payments counted as cash going out.",
  outcome:
    "The founder can see how many sales a month cover every cash cost, and which product lines carry the business.",
};

export function CaseStudies({
  kicker = "RECENT WORK",
  title,
  cases,
}: {
  kicker?: string;
  title: string;
  cases: CaseStudy[];
}) {
  return (
    <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
      <Box sx={{ maxWidth: 1040, mx: "auto" }}>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 }, maxWidth: 680, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>{kicker}</Typography>
          <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.3rem" }, lineHeight: 1.15, color: NAVY, letterSpacing: "-0.02em" }}>
            {title}
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, mt: 1.5 }}>Brand names are kept private.</Typography>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${Math.min(cases.length, 2)}, minmax(0,1fr))` }, gap: 2.5, maxWidth: cases.length === 1 ? 640 : "none", mx: "auto" }}>
          {cases.map((c) => (
            <Box key={c.brand} sx={{ background: "#fff", border: "1px solid #e3e8ef", borderRadius: "18px", p: { xs: 3, md: 3.5 } }}>
              <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: GREEN }}>{c.tag}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: NAVY, lineHeight: 1.35, mt: 1 }}>{c.brand}</Typography>
              {[
                ["The problem", c.problem],
                ["What we built", c.built],
                ["What changed", c.outcome],
              ].map(([label, text]) => (
                <Box key={label} sx={{ mt: 2 }}>
                  <Typography sx={{ fontFamily: SANS, fontSize: 13, fontWeight: 700, color: NAVY }}>{label}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, lineHeight: 1.6, mt: 0.5 }}>{text}</Typography>
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
