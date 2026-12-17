"use client";

import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CaseStudies, HOT_TUB_RETAILER, PET_BRAND } from "./CaseStudies";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";

const rise = keyframes`from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; }`;
const grow = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>{children}</Typography>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.3rem" }, lineHeight: 1.15, color: NAVY, letterSpacing: "-0.02em" }}>
    {children}
  </Typography>
);

const primaryBtn = {
  fontFamily: SANS,
  textTransform: "none",
  fontWeight: 600,
  fontSize: 15,
  borderRadius: "10px",
  px: 3.5,
  py: 1.25,
  background: NAVY,
  color: "#fff",
  "&:hover": { background: "#14213a" },
} as const;

const COMPARE = [
  { label: "Main job", acc: "Books, tax and compliance", cfo: "Profit, cash and growth decisions", ft: "Finance strategy and team" },
  { label: "Looks ahead", acc: "Rarely", cfo: "Every month", ft: "Yes" },
  { label: "Typical cost", acc: "Varies", cfo: "From $1,199 / month", ft: "$300k+ a year" },
  { label: "Right for", acc: "Every business", cfo: "Growing brands and startups", ft: "Larger companies" },
];

const WHO = [
  { key: "acc", name: "Accountant" },
  { key: "cfo", name: "Fractional CFO" },
  { key: "ft", name: "Full-time CFO" },
] as const;

function MobileCompare() {
  const [sel, setSel] = useState(1);
  const k = WHO[sel].key;
  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0.5, p: 0.5, background: "#eef2f7", borderRadius: "12px", mb: 2 }}>
        {WHO.map((w, i) => (
          <Box
            key={w.key}
            component="button"
            onClick={() => setSel(i)}
            sx={{ border: 0, cursor: "pointer", borderRadius: "9px", py: 1.1, px: 0.5, fontFamily: SANS, fontSize: 12.5, fontWeight: 700, lineHeight: 1.2, color: sel === i ? "#fff" : NAVY, background: sel === i ? NAVY : "transparent", transition: "background .2s, color .2s" }}
          >
            {w.name}
          </Box>
        ))}
      </Box>
      <Box sx={{ border: "1px solid #e3e8ef", borderRadius: "16px", overflow: "hidden", background: sel === 1 ? "rgba(47,158,110,0.05)" : "#fff" }}>
        {COMPARE.map((r, i) => (
          <Box key={r.label} sx={{ px: 2, py: 1.75, borderTop: i ? "1px solid #edf0f4" : 0 }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", color: "#8a96a8", mb: 0.4 }}>{r.label}</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: 15, fontWeight: sel === 1 ? 700 : 500, color: NAVY }}>{r[k]}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

const STEPS = [
  { week: "Week 1", title: "Access and kickoff", text: "A short call about your business, and read access to your store, ads and books." },
  { week: "Week 2", title: "Your numbers, live", text: "Daily P&L or MRR dashboard set up, with profit per order or unit economics." },
  { week: "Week 3", title: "Cash forecast", text: "How many months of cash you have, and what changes it." },
  { week: "Week 4", title: "First review", text: "We walk you through what we found and what to fix first." },
];

const PLANS = [
  { name: "Clarity", price: "$1,199", text: "See your real numbers: daily P&L, unit economics, cash and 1 call a month." },
  { name: "Growth", price: "$1,699", text: "Adds cash forecast, budget vs actuals, inventory or hiring plan, 2 calls a month.", popular: true },
  { name: "CFO Partner", price: "$2,499", text: "Adds a 3-year model, fundraising support, board pack and weekly involvement." },
];

const FAQS = [
  {
    q: "Do you replace my accountant?",
    a: "No. Your accountant keeps doing the books and tax. We use those numbers to answer the business questions: what's profitable, how long cash lasts, and where to spend next.",
  },
  {
    q: "Which tools do you work with?",
    a: "We work from what you already use: Shopify, Amazon and other marketplaces, Stripe, ad platforms, your accounting software and spreadsheets. No new system to learn.",
  },
  {
    q: "How much of my time does it take?",
    a: "A kickoff call and access to your tools in week one. After that, mostly the review calls in your plan.",
  },
  {
    q: "Which plan should I start with?",
    a: "If you're not sure, start with Clarity. You can move up when you're planning stock, hires or a raise. We'll tell you on the free call which one fits.",
  },
];

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ borderTop: "1px solid #e3e8ef" }}>
      <Box
        component="button"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, py: 2.5, border: "none", background: "transparent", cursor: "pointer", textAlign: "left" }}
      >
        <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 17 }, fontWeight: 600, color: NAVY }}>{q}</Typography>
        <Box sx={{ fontSize: 22, color: GREEN, transform: open ? "rotate(45deg)" : "none", transition: "transform .25s" }}>+</Box>
      </Box>
      <Box sx={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .3s ease" }}>
        <Box sx={{ overflow: "hidden" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, lineHeight: 1.65, pb: 2.5, pr: 4 }}>{a}</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function FractionalCFOPage() {
  const steps = useInView<HTMLDivElement>(0.3);

  return (
    <Box sx={{ background: "#fff" }}>
      {/* Hero */}
      <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
        <Box sx={{ maxWidth: 820, mx: "auto", textAlign: "center" }}>
          <Box sx={{ animation: `${rise} .7s ease both` }}>
            <Kicker>FRACTIONAL CFO · ECOMMERCE &amp; SAAS</Kicker>
          </Box>
          <Typography
            component="h1"
            sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "2.1rem", md: "3.2rem" }, lineHeight: 1.08, color: NAVY, letterSpacing: "-0.03em", animation: `${rise} .7s ease .1s both` }}
          >
            A CFO for your business, without the full-time cost.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 18 }, color: INK, lineHeight: 1.6, mt: 2.5, maxWidth: 640, mx: "auto", animation: `${rise} .7s ease .2s both` }}>
            Revenue is growing, but you don&apos;t know what&apos;s left, how long cash lasts, or which ads pay back. Your accountant does tax, not decisions. That&apos;s where we come in.
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap", mt: 4, animation: `${rise} .7s ease .3s both` }}>
            <Button component={Link} href="/book-consultation" sx={primaryBtn}>Book a Free Call</Button>
            <Button
              component={Link}
              href="/pricing"
              sx={{ ...primaryBtn, background: "transparent", color: NAVY, border: "1px solid #cfd7e3", "&:hover": { borderColor: NAVY, background: "#fff" } }}
            >
              See plans
            </Button>
          </Box>
          <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, mt: 2, animation: `${rise} .7s ease .4s both` }}>From $1,199 a month · Monthly or yearly</Typography>
        </Box>
      </Box>

      {/* Comparison */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 1000, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Kicker>WHO DOES WHAT</Kicker>
            <H2>Accountant, fractional CFO or full-time CFO?</H2>
          </Box>
          <MobileCompare />
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Box sx={{ minWidth: 640, display: "grid", gridTemplateColumns: "1.1fr 1fr 1.2fr 1fr", border: "1px solid #e3e8ef", borderRadius: "18px", overflow: "hidden" }}>
              {["", "Accountant", "Fractional CFO", "Full-time CFO"].map((h, i) => (
                <Box
                  key={h || "blank"}
                  sx={{
                    p: 2.25,
                    fontFamily: SANS,
                    fontSize: 14,
                    fontWeight: 700,
                    color: i === 2 ? "#fff" : NAVY,
                    background: i === 2 ? NAVY : "#f7f9fc",
                  }}
                >
                  {h}
                </Box>
              ))}
              {COMPARE.map((r) => (
                <Box key={r.label} sx={{ display: "contents" }}>
                  <Box sx={{ p: 2.25, fontFamily: SANS, fontSize: 14, fontWeight: 600, color: NAVY, borderTop: "1px solid #edf0f4" }}>{r.label}</Box>
                  <Box sx={{ p: 2.25, fontFamily: SANS, fontSize: 14, color: INK, borderTop: "1px solid #edf0f4" }}>{r.acc}</Box>
                  <Box sx={{ p: 2.25, fontFamily: SANS, fontSize: 14, fontWeight: 600, color: NAVY, background: "rgba(47,158,110,0.07)", borderTop: "1px solid #e1efe8" }}>{r.cfo}</Box>
                  <Box sx={{ p: 2.25, fontFamily: SANS, fontSize: 14, color: INK, borderTop: "1px solid #edf0f4" }}>{r.ft}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* First 30 days */}
      <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box ref={steps.ref} sx={{ maxWidth: 1040, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
            <Kicker>YOUR FIRST 30 DAYS</Kicker>
            <H2>Clear numbers within a month.</H2>
          </Box>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                top: 9,
                left: "12.5%",
                right: "12.5%",
                height: 2,
                background: MINT,
                transformOrigin: "left",
                transform: "scaleX(0)",
                animation: steps.inView ? `${grow} 1.6s cubic-bezier(.4,0,.2,1) .2s both` : "none",
              }}
            />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: { xs: 3, md: 3 } }}>
              {STEPS.map((s, i) => (
                <Box key={s.week} sx={{ textAlign: { md: "center" }, opacity: 0, animation: steps.inView ? `${rise} .6s ease ${0.3 + i * 0.35}s both` : "none" }}>
                  <Box sx={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", border: `3px solid ${GREEN}`, mx: { md: "auto" }, mb: 2, position: "relative" }} />
                  <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, color: GREEN, letterSpacing: "0.1em" }}>{s.week.toUpperCase()}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: NAVY, mt: 0.5 }}>{s.title}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, lineHeight: 1.55, mt: 0.75, maxWidth: { md: 220 }, mx: { md: "auto" } }}>{s.text}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Plans */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 1000, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Kicker>PLANS</Kicker>
            <H2>Pick your level. Move up any time.</H2>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2.5 }}>
            {PLANS.map((p) => (
              <Box
                key={p.name}
                sx={{
                  borderRadius: "18px",
                  p: 3.5,
                  background: p.popular ? NAVY : "#fff",
                  color: p.popular ? "#fff" : NAVY,
                  border: p.popular ? "none" : "1px solid #e3e8ef",
                }}
              >
                <Typography sx={{ fontFamily: SANS, fontSize: 20, fontWeight: 700 }}>{p.name}</Typography>
                <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75, mt: 1.5 }}>
                  <Typography sx={{ fontFamily: SANS, fontSize: 13, opacity: 0.7 }}>from</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>{p.price}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 13, opacity: 0.7 }}>/ month</Typography>
                </Box>
                <Typography sx={{ fontFamily: SANS, fontSize: 14, lineHeight: 1.6, mt: 1.5, color: p.popular ? "rgba(255,255,255,0.8)" : INK }}>{p.text}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography component={Link} href="/pricing" sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: NAVY, textDecoration: "none", "&:hover": { color: GREEN } }}>
              Compare the plans in detail →
            </Typography>
          </Box>
        </Box>
      </Box>

      <CaseStudies title="Finance work behind real brands." cases={[HOT_TUB_RETAILER, PET_BRAND]} />

      {/* FAQ */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 760, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
            <Kicker>QUESTIONS</Kicker>
            <H2>What founders ask us</H2>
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
            See what a CFO would fix first.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: "rgba(255,255,255,0.72)", mt: 1.5 }}>Free 30-minute call. No commitment.</Typography>
          <Button component={Link} href="/book-consultation" sx={{ ...primaryBtn, mt: 3.5, background: "#fff", color: NAVY, "&:hover": { background: "#e8eef5" } }}>
            Book a Free Call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
