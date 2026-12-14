"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;
const NAVY = "#1b2b42";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";
const INK = "#3a4652";

const draw = keyframes`from { stroke-dashoffset: 1400; } to { stroke-dashoffset: 0; }`;
const riseIn = keyframes`from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; }`;
const tickIn = keyframes`from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; }`;

const PLANS = [
  {
    step: "01",
    title: "Clarity",
    price: "$1,200",
    yearly: "$1,020",
    who: "For brands that need to see their real numbers",
    features: [
      "Daily P&L (ecommerce) or MRR dashboard (SaaS)",
      "Profit per order and break-even ROAS, or CAC, LTV and churn",
      "Cash balance and burn",
      "Monthly summary and 1 call a month",
    ],
  },
  {
    step: "02",
    title: "Growth",
    price: "$1,700",
    yearly: "$1,445",
    who: "For brands scaling ads, stock or headcount",
    popular: true,
    features: [
      "Everything in Clarity",
      "Cash flow forecast and runway",
      "Budget vs actuals",
      "Inventory or hiring plan",
      "Monthly review and 2 calls a month",
    ],
  },
  {
    step: "03",
    title: "CFO Partner",
    price: "$2,500",
    yearly: "$2,125",
    who: "For founders raising money or making big bets",
    features: [
      "Everything in Growth",
      "3-year financial model with scenarios",
      "Fundraising support and investor reporting",
      "Board-ready monthly pack",
      "Weekly involvement",
    ],
  },
];

const PROJECTS = [
  { title: "Daily P&L setup", price: "$1,300", text: "We build your daily P&L once. Your team runs it from there." },
  { title: "Financial model", price: "$1,500", text: "A 3-year model for fundraising or planning, with scenarios." },
  { title: "Valuation", price: "$1,000", text: "What your business is worth, with a clear report behind it." },
  { title: "Pitch deck", price: "$800", text: "Your investor story, with the numbers to back it up." },
];

// Step heights on desktop: each plan sits a step higher than the last
const LIFT = [64, 32, 0];

export function PricingSection({ asPage = false }: { asPage?: boolean } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [yearly, setYearly] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box sx={{ background: "#f5f7fb", pt: asPage ? { xs: 13, md: 16 } : { xs: 8, md: 11 }, pb: { xs: 8, md: 11 }, px: { xs: 2.5, md: 4 } }}>
      <Box ref={ref} sx={{ maxWidth: 1040, mx: "auto" }}>
        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 4 } }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>
            MONTHLY PLANS · ECOMMERCE &amp; SAAS
          </Typography>
          <Typography
            component={asPage ? "h1" : "h2"}
            sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.75rem", md: "2.4rem" }, lineHeight: 1.1, color: NAVY, letterSpacing: "-0.02em" }}
          >
            Start with clarity. Grow from there.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 16 }, color: INK, mt: 1.5, maxWidth: 640, mx: "auto", lineHeight: 1.6 }}>
            Each plan builds on the one before it. Move up when your business needs more.
          </Typography>
          <BillingToggle yearly={yearly} onChange={setYearly} />
        </Box>

        {/* Steps */}
        <Box sx={{ position: "relative", pt: { md: 2 } }}>
          {/* Rising line behind the cards (desktop) */}
          <Box
            component="svg"
            viewBox="0 0 1180 260"
            preserveAspectRatio="none"
            aria-hidden="true"
            sx={{ display: { xs: "none", md: "block" }, position: "absolute", left: 0, right: 0, top: 0, width: "100%", height: 260, pointerEvents: "none" }}
          >
            {inView && (
              <Box
                component="path"
                d="M0 212 C 200 212, 320 200, 405 167 S 660 164, 795 121 S 1060 116, 1180 110"
                fill="none"
                stroke={MINT}
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="1400"
                sx={{ animation: `${draw} 1.8s cubic-bezier(.4,0,.2,1) both` }}
              />
            )}
          </Box>

          <Box
            sx={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0,1fr))" },
              gap: { xs: 3, md: 3 },
              alignItems: "start",
            }}
          >
            {PLANS.map((p, i) => {
              const dark = !!p.popular;
              return (
                <Box
                  key={p.title}
                  sx={{
                    mt: { md: `${LIFT[i] + 50}px` },
                    opacity: 0,
                    animation: inView ? `${riseIn} .8s cubic-bezier(.2,.8,.2,1) ${0.35 + i * 0.35}s both` : "none",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      height: "100%",
                      background: dark ? NAVY : "#fff",
                      color: dark ? "#fff" : NAVY,
                      border: dark ? "none" : "1px solid #e3e8ef",
                      borderRadius: "18px",
                      boxShadow: dark ? "0 30px 60px rgba(27,43,66,0.25)" : "0 16px 40px rgba(27,43,66,0.06)",
                      px: { xs: 2.5, md: 3 },
                      pt: 3,
                      pb: 3,
                      transition: "transform .3s ease, box-shadow .3s ease",
                      "&:hover": { transform: "translateY(-6px)", boxShadow: "0 30px 60px rgba(27,43,66,0.18)" },
                    }}
                  >
                    {p.popular && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: -13,
                          right: 24,
                          background: MINT,
                          color: NAVY,
                          fontFamily: SANS,
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          borderRadius: "999px",
                          px: 1.5,
                          py: 0.5,
                        }}
                      >
                        MOST CHOSEN
                      </Box>
                    )}

                    <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, mb: 1 }}>
                      <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, color: dark ? MINT : GREEN, letterSpacing: "0.1em" }}>
                        STEP {p.step}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontFamily: SANS, fontSize: { xs: 22, md: 24 }, fontWeight: 700, letterSpacing: "-0.02em", mb: 0.75 }}>
                      {p.title}
                    </Typography>
                    <Typography sx={{ fontFamily: SANS, fontSize: 13.5, color: dark ? "rgba(255,255,255,0.75)" : INK, mb: 2, minHeight: { md: 40 } }}>
                      {p.who}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75, mb: 2 }}>
                      <Typography sx={{ fontFamily: SANS, fontSize: 13, color: dark ? "rgba(255,255,255,0.6)" : INK }}>from</Typography>
                      <Typography sx={{ fontFamily: SANS, fontSize: { xs: 26, md: 28 }, fontWeight: 700, letterSpacing: "-0.02em", color: dark ? "#fff" : NAVY }}>
                        {yearly ? p.yearly : p.price}
                      </Typography>
                      <Typography sx={{ fontFamily: SANS, fontSize: 12.5, color: dark ? "rgba(255,255,255,0.6)" : INK }}>
                        / month{yearly ? ", billed yearly" : ""}
                      </Typography>
                    </Box>

                    <Box sx={{ height: "1px", background: dark ? "rgba(255,255,255,0.15)" : "#e8ecf1", mb: 2 }} />

                    <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mb: 2.5 }}>
                      {p.features.map((f, k) => (
                        <Box
                          component="li"
                          key={f}
                          sx={{
                            display: "flex",
                            gap: 1.25,
                            alignItems: "flex-start",
                            mb: 1.1,
                            fontFamily: SANS,
                            fontSize: 13.5,
                            lineHeight: 1.45,
                            color: dark ? "#fff" : NAVY,
                            opacity: 0,
                            animation: inView ? `${tickIn} .45s ease-out ${0.8 + i * 0.35 + k * 0.12}s both` : "none",
                          }}
                        >
                          <Box
                            sx={{
                              mt: "2px",
                              width: 16,
                              height: 16,
                              flexShrink: 0,
                              borderRadius: "50%",
                              display: "grid",
                              placeItems: "center",
                              background: dark ? "rgba(62,190,134,0.18)" : "rgba(47,158,110,0.12)",
                              color: dark ? MINT : GREEN,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            ✓
                          </Box>
                          {f}
                        </Box>
                      ))}
                    </Box>

                    <Button
                      component={Link}
                      href="/book-consultation"
                      fullWidth
                      sx={{
                        fontFamily: SANS,
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: 14,
                        borderRadius: "10px",
                        py: 1,
                        color: dark ? NAVY : "#fff",
                        background: dark ? "#fff" : NAVY,
                        "&:hover": { background: dark ? "#e8eef5" : "#14213a" },
                      }}
                    >
                      Book a call
                    </Button>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* One-time projects */}
        <Box
          sx={{
            mt: { xs: 6, md: 7 },
            opacity: 0,
            animation: inView ? `${riseIn} .8s cubic-bezier(.2,.8,.2,1) 1.6s both` : "none",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, whiteSpace: "nowrap" }}>
              OR START WITH A ONE-TIME PROJECT
            </Typography>
            <Box sx={{ flex: 1, height: "1px", background: "#dfe5ee" }} />
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, minmax(0,1fr))" },
              gap: 2,
            }}
          >
            {PROJECTS.map((pr) => (
              <Box
                key={pr.title}
                component={Link}
                href="/book-consultation"
                sx={{
                  display: "block",
                  textDecoration: "none",
                  background: "#fff",
                  border: "1px solid #e3e8ef",
                  borderRadius: "14px",
                  p: 2.25,
                  transition: "all .25s ease",
                  "&:hover": { borderColor: GREEN, transform: "translateY(-4px)", boxShadow: "0 14px 30px rgba(27,43,66,0.08)" },
                  "&:hover .arr": { transform: "translateX(4px)", color: GREEN },
                }}
              >
                <Typography sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 700, color: NAVY, mb: 0.5 }}>{pr.title}</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, lineHeight: 1.5, mb: 1.25, minHeight: { md: 58 } }}>{pr.text}</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, mb: 1.5 }}>
                  from{" "}
                  <Box component="span" sx={{ fontSize: 17, fontWeight: 700, color: NAVY }}>{pr.price}</Box>
                  {" "}one-time
                </Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: NAVY }}>
                  Book a call{" "}
                  <Box component="span" className="arr" sx={{ display: "inline-block", transition: "all .25s" }}>
                    →
                  </Box>
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ textAlign: "center", mt: 6, display: asPage ? "none" : "block" }}>
          <Box
            component={Link}
            href="/pricing"
            sx={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 15,
              color: NAVY,
              textDecoration: "none",
              borderBottom: `1px solid ${NAVY}`,
              pb: "2px",
              "&:hover": { color: GREEN, borderColor: GREEN },
            }}
          >
            Compare the plans in detail →
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default PricingSection;

export function BillingToggle({ yearly, onChange }: { yearly: boolean; onChange: (v: boolean) => void }) {
  const opt = (label: string, val: boolean) => (
    <Box
      component="button"
      type="button"
      onClick={() => onChange(val)}
      aria-pressed={yearly === val}
      sx={{
        border: "none",
        cursor: "pointer",
        fontFamily: SANS,
        fontSize: 13,
        fontWeight: 600,
        px: 2,
        py: 0.75,
        borderRadius: "999px",
        background: yearly === val ? NAVY : "transparent",
        color: yearly === val ? "#fff" : NAVY,
        transition: "all .25s ease",
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      {label}
      {val && (
        <Box component="span" sx={{ fontSize: 11, fontWeight: 700, background: MINT, color: NAVY, borderRadius: "999px", px: 1, py: 0.25 }}>
          SAVE 15%
        </Box>
      )}
    </Box>
  );
  return (
    <Box sx={{ display: "inline-flex", mt: 3, p: 0.5, background: "#fff", border: "1px solid #e3e8ef", borderRadius: "999px" }}>
      {opt("Monthly", false)}
      {opt("Yearly", true)}
    </Box>
  );
}
