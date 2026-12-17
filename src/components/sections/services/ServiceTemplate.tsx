"use client";

import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type CaseStudy, CaseStudies } from "./CaseStudies";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";

const rise = keyframes`from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; }`;
const grow = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

export type ServiceContent = {
  kicker: string;
  title: string;
  intro: string;
  priceLine: string;
  features: { kicker: string; title: string; items: [string, string][] };
  steps: { kicker: string; title: string; items: { label: string; title: string; text: string }[] };
  offers: { kicker: string; title: string; items: { name: string; price: string; suffix?: string; text: string; points: string[]; dark?: boolean }[] };
  cases?: { title: string; items: CaseStudy[] };
  faqs: { q: string; a: string }[];
  cta: string;
};

function useInView<T extends Element>(threshold = 0.3) {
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

const btn = {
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

export function Faq({ q, a }: { q: string; a: string }) {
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

export default function ServiceTemplate({ c }: { c: ServiceContent }) {
  const steps = useInView<HTMLDivElement>();
  const n = c.steps.items.length;

  return (
    <Box sx={{ background: "#fff" }}>
      {/* Hero */}
      <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
        <Box sx={{ maxWidth: 840, mx: "auto", textAlign: "center" }}>
          <Box sx={{ animation: `${rise} .7s ease both` }}>
            <Kicker>{c.kicker}</Kicker>
          </Box>
          <Typography
            component="h1"
            sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "2.1rem", md: "3.2rem" }, lineHeight: 1.08, color: NAVY, letterSpacing: "-0.03em", animation: `${rise} .7s ease .1s both` }}
          >
            {c.title}
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 18 }, color: INK, lineHeight: 1.6, mt: 2.5, maxWidth: 660, mx: "auto", animation: `${rise} .7s ease .2s both` }}>
            {c.intro}
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap", mt: 4, animation: `${rise} .7s ease .3s both` }}>
            <Button component={Link} href="/book-consultation" sx={btn}>Book a Free Call</Button>
            <Button component={Link} href="/pricing" sx={{ ...btn, background: "transparent", color: NAVY, border: "1px solid #cfd7e3", "&:hover": { borderColor: NAVY, background: "#fff" } }}>
              See plans
            </Button>
          </Box>
          <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, mt: 2, animation: `${rise} .7s ease .4s both` }}>{c.priceLine}</Typography>
        </Box>
      </Box>

      {/* Features */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 1040, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Kicker>{c.features.kicker}</Kicker>
            <H2>{c.features.title}</H2>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, minmax(0,1fr))" }, gap: 2 }}>
            {c.features.items.map(([t, d]) => (
              <Box key={t} sx={{ border: "1px solid #e3e8ef", borderRadius: "16px", p: 3, display: "flex", gap: 1.5 }}>
                <Box sx={{ mt: "2px", width: 18, height: 18, flexShrink: 0, borderRadius: "50%", background: "rgba(47,158,110,0.12)", color: GREEN, display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>✓</Box>
                <Box>
                  <Typography sx={{ fontFamily: SANS, fontSize: 16, fontWeight: 700, color: NAVY }}>{t}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, lineHeight: 1.55, mt: 0.5 }}>{d}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Steps */}
      <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box ref={steps.ref} sx={{ maxWidth: 1000, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
            <Kicker>{c.steps.kicker}</Kicker>
            <H2>{c.steps.title}</H2>
          </Box>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                top: 9,
                left: `${50 / n}%`,
                right: `${50 / n}%`,
                height: 2,
                background: MINT,
                transformOrigin: "left",
                transform: "scaleX(0)",
                animation: steps.inView ? `${grow} 1.4s cubic-bezier(.4,0,.2,1) .2s both` : "none",
              }}
            />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${n}, 1fr)` }, gap: 3 }}>
              {c.steps.items.map((s, i) => (
                <Box key={s.title} sx={{ textAlign: { md: "center" }, opacity: 0, animation: steps.inView ? `${rise} .6s ease ${0.3 + i * 0.35}s both` : "none" }}>
                  <Box sx={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", border: `3px solid ${GREEN}`, mx: { md: "auto" }, mb: 2, position: "relative" }} />
                  <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, color: GREEN, letterSpacing: "0.1em" }}>{s.label.toUpperCase()}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: NAVY, mt: 0.5 }}>{s.title}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, lineHeight: 1.55, mt: 0.75, maxWidth: { md: 260 }, mx: { md: "auto" } }}>{s.text}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Offers */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 1040, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Kicker>{c.offers.kicker}</Kicker>
            <H2>{c.offers.title}</H2>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${c.offers.items.length}, minmax(0,1fr))` }, gap: 2.5, maxWidth: c.offers.items.length === 2 ? 760 : "none", mx: "auto" }}>
            {c.offers.items.map((o) => (
              <Box key={o.name} sx={{ borderRadius: "18px", p: 3.5, background: o.dark ? NAVY : "#fff", color: o.dark ? "#fff" : NAVY, border: o.dark ? "none" : "1px solid #e3e8ef", display: "flex", flexDirection: "column" }}>
                <Typography sx={{ fontFamily: SANS, fontSize: 20, fontWeight: 700 }}>{o.name}</Typography>
                <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75, mt: 1.5 }}>
                  <Typography sx={{ fontFamily: SANS, fontSize: 13, opacity: 0.7 }}>from</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>{o.price}</Typography>
                  {o.suffix && <Typography sx={{ fontFamily: SANS, fontSize: 13, opacity: 0.7 }}>{o.suffix}</Typography>}
                </Box>
                <Typography sx={{ fontFamily: SANS, fontSize: 14, lineHeight: 1.6, mt: 1, color: o.dark ? "rgba(255,255,255,0.8)" : INK }}>{o.text}</Typography>
                <Box sx={{ height: "1px", background: o.dark ? "rgba(255,255,255,0.15)" : "#e8ecf1", my: 2.5 }} />
                <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, flex: 1 }}>
                  {o.points.map((p) => (
                    <Box component="li" key={p} sx={{ display: "flex", gap: 1.25, mb: 1.1, fontFamily: SANS, fontSize: 14, lineHeight: 1.45 }}>
                      <Box component="span" sx={{ color: o.dark ? MINT : GREEN, fontWeight: 700 }}>✓</Box>
                      {p}
                    </Box>
                  ))}
                </Box>
                <Button component={Link} href="/book-consultation" fullWidth sx={{ ...btn, mt: 2, background: o.dark ? "#fff" : NAVY, color: o.dark ? NAVY : "#fff", "&:hover": { background: o.dark ? "#e8eef5" : "#14213a" } }}>
                  Book a call
                </Button>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {c.cases && <CaseStudies title={c.cases.title} cases={c.cases.items} />}

      {/* FAQ */}
      <Box sx={{ background: c.cases ? "#fff" : "#f5f7fb", px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 760, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
            <Kicker>QUESTIONS</Kicker>
            <H2>What founders ask us</H2>
          </Box>
          <Box sx={{ borderBottom: "1px solid #e3e8ef" }}>
            {c.faqs.map((f) => (
              <Faq key={f.q} {...f} />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Call */}
      <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 4 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", borderRadius: { xs: "20px", md: "28px" }, background: NAVY, textAlign: "center", px: 3, py: { xs: 7, md: 9 } }}>
          <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.6rem", md: "2.3rem" }, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.15 }}>{c.cta}</Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: "rgba(255,255,255,0.72)", mt: 1.5 }}>Free 30-minute call. No commitment.</Typography>
          <Button component={Link} href="/book-consultation" sx={{ ...btn, mt: 3.5, background: "#fff", color: NAVY, "&:hover": { background: "#e8eef5" } }}>
            Book a Free Call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
