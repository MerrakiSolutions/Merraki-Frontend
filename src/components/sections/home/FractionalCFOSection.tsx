"use client";

import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";

const rise = keyframes`from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; }`;
const tick = keyframes`from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; }`;
const check = keyframes`from { transform: scale(0); } to { transform: scale(1); }`;

const CARDS = [
  {
    tag: "For ecommerce brands",
    title: "Know what every order really earns.",
    items: ["Daily P&L across your store and marketplaces", "Profit per order and break-even ROAS", "Cash flow and inventory planning", "Monthly review call"],
    href: "/daily-pnl",
    link: "See Daily P&L",
    dark: false,
  },
  {
    tag: "For SaaS companies",
    title: "Know your runway before investors ask.",
    items: ["MRR, churn and cohort tracking", "Cash runway and burn plan", "Financial model for fundraising", "Investor-ready reporting"],
    href: "/fundraising",
    link: "See Fundraising",
    dark: true,
  },
];

export function FractionalCFOSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const a = (d: number) => ({ opacity: 0, animation: inView ? `${rise} .7s cubic-bezier(.2,.8,.2,1) ${d}s both` : "none" });

  return (
    <Box component="section" sx={{ background: "#fff", px: { xs: 2.5, md: 4 }, py: { xs: 9, md: 12 } }}>
      <Box ref={ref} sx={{ maxWidth: 1040, mx: "auto" }}>
        <Box sx={{ textAlign: "center", maxWidth: 700, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5, ...a(0) }}>
            FRACTIONAL CFO
          </Typography>
          <Typography
            component="h2"
            sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.85rem", md: "2.5rem" }, lineHeight: 1.12, color: NAVY, letterSpacing: "-0.025em", ...a(0.08) }}
          >
            Your finance team, without the full-time hire.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15.5, md: 17 }, color: INK, lineHeight: 1.6, mt: 2, ...a(0.16) }}>
            A part-time CFO who knows your business model and keeps your numbers clear, every month.
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 6 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 2.5, md: 3 } }}>
          {CARDS.map((c, ci) => (
            <Box
              key={c.tag}
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "22px",
                p: { xs: 3.5, md: 4.5 },
                background: c.dark ? NAVY : "#f5f7fb",
                color: c.dark ? "#fff" : NAVY,
                border: c.dark ? "none" : "1px solid #e3e8ef",
                transition: "transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: "0 24px 50px rgba(27,43,66,0.12)" },
                "&:hover .go": { transform: "translateX(4px)" },
                ...a(0.25 + ci * 0.15),
              }}
            >
              {/* subtle corner glow */}
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  top: -80,
                  right: -80,
                  width: 220,
                  height: 220,
                  borderRadius: "50%",
                  background: c.dark ? "radial-gradient(circle, rgba(62,190,134,0.22), transparent 70%)" : "radial-gradient(circle, rgba(47,158,110,0.12), transparent 70%)",
                  pointerEvents: "none",
                }}
              />
              <Box
                sx={{
                  display: "inline-block",
                  fontFamily: SANS,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "999px",
                  color: c.dark ? MINT : GREEN,
                  background: c.dark ? "rgba(62,190,134,0.14)" : "rgba(47,158,110,0.1)",
                }}
              >
                {c.tag}
              </Box>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 22, md: 26 }, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, mt: 2, mb: 3 }}>
                {c.title}
              </Typography>

              {c.items.map((it, k) => {
                const delay = 0.6 + ci * 0.15 + k * 0.12;
                return (
                  <Box
                    key={it}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      py: 1.25,
                      borderTop: k ? `1px solid ${c.dark ? "rgba(255,255,255,0.1)" : "#e3e8ef"}` : "none",
                      opacity: 0,
                      animation: inView ? `${tick} .5s ease ${delay}s both` : "none",
                    }}
                  >
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        flexShrink: 0,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                        fontWeight: 700,
                        color: c.dark ? NAVY : "#fff",
                        background: c.dark ? MINT : GREEN,
                        transform: "scale(0)",
                        animation: inView ? `${check} .35s cubic-bezier(.3,1.6,.5,1) ${delay + 0.15}s both` : "none",
                      }}
                    >
                      ✓
                    </Box>
                    <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 16 }, color: c.dark ? "rgba(255,255,255,0.9)" : NAVY }}>{it}</Typography>
                  </Box>
                );
              })}

              <Typography
                component={Link}
                href={c.href}
                sx={{ display: "inline-block", mt: 3, fontFamily: SANS, fontSize: 15, fontWeight: 600, textDecoration: "none", color: c.dark ? "#fff" : NAVY }}
              >
                {c.link}{" "}
                <Box component="span" className="go" sx={{ display: "inline-block", transition: "transform .25s" }}>→</Box>
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ textAlign: "center", mt: { xs: 5, md: 6 }, ...a(0.9) }}>
          <Button
            component={Link}
            href="/book-consultation"
            sx={{ fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 15, borderRadius: "10px", px: 3.5, py: 1.3, background: NAVY, color: "#fff", "&:hover": { background: "#14213a" } }}
          >
            Book a Free Call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default FractionalCFOSection;
