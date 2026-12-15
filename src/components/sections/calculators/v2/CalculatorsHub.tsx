"use client";

import { Box, Typography } from "@mui/material";
import Link from "next/link";
import { keyframes } from "@mui/system";
import { GREEN, INK, NAVY, SANS, rise } from "./CalcKit";

const draw = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;
const grow = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;
const swing = keyframes`0%,100% { transform: rotate(-38deg); } 50% { transform: rotate(18deg); }`;
const pop = keyframes`from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: scale(1); }`;

/** Small animated sketch for each calculator card. */
function Sketch({ kind, dark, delay }: { kind: string; dark: boolean; delay: number }) {
  const c = dark ? "#3EBE86" : GREEN;
  const faint = dark ? "rgba(255,255,255,0.14)" : "#e6ebf2";
  const d = (n: number) => `${delay + n}s`;
  const line = { strokeDasharray: 1, animation: `${draw} 1.2s cubic-bezier(.4,0,.2,1) ${d(0.2)} both` } as const;
  const bar = (i: number) => ({ transformBox: "fill-box", transformOrigin: "bottom", animation: `${grow} .6s cubic-bezier(.2,.8,.2,1) ${d(0.2 + i * 0.08)} both` }) as const;
  return (
    <Box
      component="svg"
      viewBox="0 0 120 64"
      aria-hidden
      sx={{ width: 120, height: 64, flexShrink: 0, overflow: "visible", "& *": { vectorEffect: "non-scaling-stroke" } }}
    >
      {kind === "roas" && (
        <>
          <path d="M14 58 A46 46 0 0 1 106 58" fill="none" stroke={faint} strokeWidth={8} strokeLinecap="round" />
          <path d="M14 58 A46 46 0 0 1 106 58" pathLength={1} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" style={line} />
          <Box component="g" sx={{ transformOrigin: "60px 58px", animation: `${swing} 4s ease-in-out ${d(0.4)} infinite` }}>
            <line x1={60} y1={58} x2={60} y2={20} stroke={dark ? "#fff" : NAVY} strokeWidth={3} strokeLinecap="round" />
          </Box>
          <circle cx={60} cy={58} r={5} fill={dark ? "#fff" : NAVY} />
        </>
      )}
      {kind === "margin" &&
        [54, 42, 30, 20].map((h, i) => (
          <Box component="rect" key={i} x={8 + i * 28} y={60 - h} width={18} height={h} rx={3} fill={i === 3 ? c : faint} sx={bar(i)} />
        ))}
      {kind === "ltv" && (
        <>
          <Box component="rect" x={22} y={8} width={30} height={52} rx={4} fill={c} sx={bar(0)} />
          <Box component="rect" x={68} y={40} width={30} height={20} rx={4} fill={faint} sx={bar(1)} />
          <Box component="text" x={37} y={4} textAnchor="middle" fontSize={9} fontWeight={700} fill={c} sx={{ animation: `${pop} .4s ease ${d(0.9)} both`, transformBox: "fill-box", transformOrigin: "center" }}>LTV</Box>
          <Box component="text" x={83} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill={dark ? "rgba(255,255,255,0.6)" : INK} sx={{ animation: `${pop} .4s ease ${d(1)} both`, transformBox: "fill-box", transformOrigin: "center" }}>CAC</Box>
        </>
      )}
      {kind === "orders" && (
        <>
          {[14, 22, 30, 40, 50, 58].map((h, i) => (
            <Box component="rect" key={i} x={4 + i * 19} y={62 - h} width={12} height={h} rx={2} fill={i >= 3 ? c : faint} sx={bar(i)} />
          ))}
          <line x1={0} x2={120} y1={30} y2={30} stroke={dark ? "#fff" : NAVY} strokeDasharray="3 3" strokeWidth={1.5} opacity={0.6} />
        </>
      )}
      {kind === "runway" && (
        <>
          <path d="M4 10 L28 18 L52 24 L76 36 L100 48 L116 58" pathLength={1} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" style={line} />
          <Box component="circle" cx={116} cy={58} r={4.5} fill="#ff8a8a" sx={{ animation: `${pop} .4s ease ${d(1.3)} both`, transformBox: "fill-box", transformOrigin: "center" }} />
        </>
      )}
      {kind === "valuation" && (
        <>
          <line x1={6} x2={114} y1={34} y2={34} stroke={faint} strokeWidth={6} strokeLinecap="round" />
          <path d="M34 34 L88 34" pathLength={1} stroke={c} strokeWidth={6} strokeLinecap="round" style={line} />
          {[34, 61, 88].map((x, i) => (
            <Box component="circle" key={x} cx={x} cy={34} r={6} fill={dark ? NAVY : "#fff"} stroke={c} strokeWidth={3} sx={{ animation: `${pop} .4s ease ${d(0.5 + i * 0.15)} both`, transformBox: "fill-box", transformOrigin: "center" }} />
          ))}
        </>
      )}
    </Box>
  );
}

const CALCS = [
  { href: "/calculators/break-even-roas", kind: "roas", tag: "Ads", title: "Break-even ROAS", text: "The ROAS your ads need before they make money, after product, shipping, fees and returns." },
  { href: "/calculators/margins", kind: "margin", tag: "Profit", title: "Store profit", text: "Gross margin, margin after shipping and ads, and what you keep." },
  { href: "/calculators/ltv", kind: "ltv", tag: "Customers", title: "LTV vs CAC", text: "Whether a customer is worth what you pay to get them." },
  { href: "/calculators/breakeven", kind: "orders", tag: "Orders", title: "Break-even orders", text: "Orders you need each month to cover every cost." },
  { href: "/calculators/runway", kind: "runway", tag: "Cash", title: "Cash runway", text: "How many months of cash you have, with growth." },
  { href: "/calculators/valuation", kind: "valuation", tag: "Fundraising", title: "Valuation", text: "A quick value range using three methods." },
];

export default function CalculatorsHub() {
  return (
    <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 11 } }}>
      <Box sx={{ maxWidth: 1040, mx: "auto" }}>
        <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto", animation: `${rise} .6s ease both` }}>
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
                transition: "transform .25s ease, box-shadow .25s ease, border-color .25s ease",
                animation: `${rise} .6s cubic-bezier(.2,.8,.2,1) ${0.15 + i * 0.08}s both`,
                "&:hover": { transform: "translateY(-4px)", boxShadow: "0 18px 40px rgba(27,43,66,0.12)", borderColor: GREEN },
                "&:hover .arr": { transform: "translateX(4px)" },
              }}
            >
              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 2 }}>
                <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: i === 0 ? "#3EBE86" : GREEN }}>{c.tag.toUpperCase()}</Typography>
                <Sketch kind={c.kind} dark={i === 0} delay={0.3 + i * 0.08} />
                </Box>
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
