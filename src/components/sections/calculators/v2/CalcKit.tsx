"use client";

import { Box, Button, InputBase, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export const SANS = `"DM Sans", system-ui, sans-serif`;
export const NAVY = "#1b2b42";
export const INK = "#4a5568";
export const GREEN = "#2F9E6E";
export const MINT = "#3EBE86";
export const RED = "#ff8a8a";

export const rise = keyframes`from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; }`;
const drift = keyframes`0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-40px,30px) scale(1.15); }`;
const flash = keyframes`0% { text-shadow: 0 0 0 rgba(62,190,134,0); } 30% { text-shadow: 0 0 22px rgba(62,190,134,0.55); } 100% { text-shadow: 0 0 0 rgba(62,190,134,0); }`;
const cellFlash = keyframes`0% { background: rgba(255,255,255,0.06); } 25% { background: rgba(62,190,134,0.22); } 100% { background: rgba(255,255,255,0.06); }`;
const drawLine = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;
const fadeIn = keyframes`from { opacity: 0; } to { opacity: 1; }`;
const grow = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;

/** Counts how many times a value has changed, so a flash can replay on each change. */
function useChangeKey(value: string) {
  const [k, setK] = useState(0);
  const prev = useRef(value);
  useEffect(() => {
    if (prev.current !== value) {
      prev.current = value;
      setK((n) => n + 1);
    }
  }, [value]);
  return k;
}

/** Reveals children with a short rise when scrolled into view. */
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Box ref={ref} sx={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(16px)", transition: `opacity .6s ease ${delay}s, transform .6s ease ${delay}s` }}>
      {children}
    </Box>
  );
}

export const usd = (n: number, digits = 0) =>
  (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const shortUsd = (n: number) => {
  const a = Math.abs(n);
  const s = a >= 1e9 ? `${(a / 1e9).toFixed(1)}B` : a >= 1e6 ? `${(a / 1e6).toFixed(1)}M` : a >= 1e3 ? `${(a / 1e3).toFixed(0)}k` : `${Math.round(a)}`;
  return (n < 0 ? "-$" : "$") + s;
};
export const pct = (n: number, d = 1) => `${n.toFixed(d)}%`;

/** Smoothly animates a number toward its target. */
export function useTween(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (!isFinite(target)) {
      setV(target);
      return;
    }
    const a = isFinite(from.current) ? from.current : target;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 450);
      const val = a + (target - a) * (1 - Math.pow(1 - p, 3));
      from.current = val;
      setV(val);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export function Field({
  label,
  value,
  onChange,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <Box sx={{ mb: 2.25 }}>
      <Typography component="label" sx={{ display: "block", fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: NAVY, mb: 0.75 }}>
        {label}
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          background: "#fff",
          border: "1px solid #dfe5ee",
          borderRadius: "10px",
          px: 1.75,
          transition: "border-color .2s, box-shadow .2s",
          "&:focus-within": { borderColor: GREEN, boxShadow: "0 0 0 3px rgba(47,158,110,0.12)" },
        }}
      >
        {prefix && <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, mr: 0.75 }}>{prefix}</Typography>}
        <InputBase
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.\-]/g, ""))}
          inputProps={{ inputMode: "decimal", "aria-label": label }}
          sx={{ flex: 1, fontFamily: SANS, fontSize: 15, fontWeight: 600, color: NAVY, py: 1.1 }}
        />
        {suffix && <Typography sx={{ fontFamily: SANS, fontSize: 14, color: INK, ml: 0.75, whiteSpace: "nowrap" }}>{suffix}</Typography>}
      </Box>
      {hint && <Typography sx={{ fontFamily: SANS, fontSize: 12, color: INK, mt: 0.5 }}>{hint}</Typography>}
    </Box>
  );
}

export const num = (s: string) => {
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
};

export function Headline({ label, value, tone = "light", sub }: { label: string; value: string; tone?: "light" | "good" | "bad"; sub?: string }) {
  const k = useChangeKey(tone + (sub ?? ""));
  return (
    <Box>
      <Typography sx={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{label}</Typography>
      <Typography
        sx={{
          fontFamily: SANS,
          fontSize: { xs: 40, md: 52 },
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          mt: 0.5,
          color: tone === "good" ? MINT : tone === "bad" ? RED : "#fff",
          transition: "color .4s ease",
          fontVariantNumeric: "tabular-nums",
          animation: k ? `${flash} .9s ease` : `${rise} .6s ease .35s both`,
        }}
        key={`h${k}`}
      >
        {value}
      </Typography>
      {sub && (
        <Typography key={`s${k}`} sx={{ fontFamily: SANS, fontSize: 14, color: "rgba(255,255,255,0.75)", mt: 1, animation: `${fadeIn} .5s ease ${k ? 0 : 0.5}s both` }}>
          {sub}
        </Typography>
      )}
    </Box>
  );
}

function StatCell({ label, value, i }: { label: string; value: string; i: number }) {
  const k = useChangeKey(value);
  return (
    <Box sx={{ animation: `${rise} .55s ease ${0.5 + i * 0.1}s both` }}>
      <Box
        key={k}
        sx={{
          background: "rgba(255,255,255,0.06)",
          borderRadius: "12px",
          p: 1.75,
          height: "100%",
          animation: k ? `${cellFlash} .8s ease` : "none",
          transition: "transform .2s",
          "&:hover": { transform: "translateY(-2px)" },
        }}
      >
        <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "rgba(255,255,255,0.65)" }}>{label}</Typography>
        <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 18 }, fontWeight: 700, color: "#fff", mt: 0.25, fontVariantNumeric: "tabular-nums" }}>{value}</Typography>
      </Box>
    </Box>
  );
}

export function Stats({ items }: { items: { label: string; value: string }[] }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(items.length, 3)}, 1fr)`, gap: 1.5, mt: 3 }}>
      {items.map((s, i) => (
        <StatCell key={s.label} label={s.label} value={s.value} i={i} />
      ))}
    </Box>
  );
}

/** Minimal line / bar chart in SVG, drawn on the dark results panel. */
export function MiniChart({
  data,
  kind = "line",
  zero = true,
  caption,
}: {
  data: { x: string; y: number }[];
  kind?: "line" | "bar";
  zero?: boolean;
  caption?: string;
}) {
  if (!data.length) return null;
  const W = 520, H = 150, P = 6;
  const ys = data.map((d) => d.y);
  const max = Math.max(...ys, zero ? 0 : -Infinity);
  const min = Math.min(...ys, zero ? 0 : Infinity);
  const span = max - min || 1;
  const y = (v: number) => P + (H - 2 * P) * (1 - (v - min) / span);
  const step = (W - 2 * P) / Math.max(1, data.length - (kind === "line" ? 1 : 0));
  const zeroY = y(0);

  return (
    <Box sx={{ mt: 3, animation: `${fadeIn} .6s ease .6s both` }}>
      <Box
        component="svg"
        viewBox={`0 0 ${W} ${H}`}
        sx={{
          width: "100%",
          height: { xs: 120, md: 150 },
          display: "block",
          overflow: "visible",
          "& path, & rect, & line": { transition: "d .5s cubic-bezier(.2,.8,.2,1), y .5s cubic-bezier(.2,.8,.2,1), height .5s cubic-bezier(.2,.8,.2,1), fill .4s" },
          "& .ln": { strokeDasharray: 1, strokeDashoffset: 0, animation: `${drawLine} 1.4s cubic-bezier(.4,0,.2,1) .7s both` },
          "& .ar": { animation: `${fadeIn} .8s ease 1.4s both` },
          "& .br": { transformBox: "fill-box", transformOrigin: "bottom", animation: `${grow} .7s cubic-bezier(.2,.8,.2,1) both` },
          "& .br.neg": { transformOrigin: "top" },
        }}
        preserveAspectRatio="none"
      >
        {min < 0 && max > 0 && <line x1={0} x2={W} y1={zeroY} y2={zeroY} stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" />}
        {kind === "line" ? (
          <>
            <path
              d={`M${P} ${zeroY} ` + data.map((d, i) => `L${P + i * step} ${y(d.y)}`).join(" ") + ` L${P + (data.length - 1) * step} ${zeroY} Z`}
              fill="rgba(62,190,134,0.15)"
              className="ar"
            />
            <path
              className="ln"
              pathLength={1}
              d={data.map((d, i) => `${i ? "L" : "M"}${P + i * step} ${y(d.y)}`).join(" ")}
              fill="none"
              stroke={MINT}
              strokeWidth={2.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : (
          data.map((d, i) => {
            const bw = step * 0.62;
            const top = Math.min(y(d.y), zeroY);
            return (
              <rect
                key={i}
                className={d.y >= 0 ? "br" : "br neg"}
                style={{ animationDelay: `${0.7 + i * 0.05}s` }}
                x={P + i * step + (step - bw) / 2}
                y={top}
                width={bw}
                height={Math.max(1, Math.abs(y(d.y) - zeroY))}
                rx={3}
                fill={d.y >= 0 ? MINT : RED}
              />
            );
          })
        )}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.75 }}>
        <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: "rgba(255,255,255,0.55)" }}>{data[0].x}</Typography>
        {caption && <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: "rgba(255,255,255,0.55)" }}>{caption}</Typography>}
        <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: "rgba(255,255,255,0.55)" }}>{data[data.length - 1].x}</Typography>
      </Box>
    </Box>
  );
}

export function CalcPage({
  kicker,
  title,
  intro,
  inputs,
  results,
  explain,
}: {
  kicker: string;
  title: string;
  intro: string;
  inputs: React.ReactNode;
  results: React.ReactNode;
  explain: { title: string; points: string[] };
}) {
  return (
    <Box sx={{ background: "#fff" }}>
      <Box sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 12, md: 15 }, pb: { xs: 6, md: 9 } }}>
        <Box sx={{ maxWidth: 1080, mx: "auto" }}>
          <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto", animation: `${rise} .6s ease both` }}>
            <Typography component={Link} href="/calculators" sx={{ fontFamily: SANS, fontSize: 13, color: INK, textDecoration: "none", "&:hover": { color: GREEN } }}>
              ← All calculators
            </Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mt: 2.5, mb: 1.5 }}>{kicker}</Typography>
            <Typography component="h1" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "2rem", md: "2.8rem" }, lineHeight: 1.1, color: NAVY, letterSpacing: "-0.025em" }}>
              {title}
            </Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: INK, lineHeight: 1.6, mt: 2 }}>{intro}</Typography>
          </Box>

          <Box
            sx={{
              mt: { xs: 4, md: 6 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
              border: "1px solid #e3e8ef",
              borderRadius: "22px",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(27,43,66,0.08)",
              animation: `${rise} .6s ease .15s both`,
            }}
          >
            <Box sx={{ background: "#fff", p: { xs: 3, md: 4.5 } }}>
              <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", color: INK, mb: 2.5 }}>YOUR NUMBERS</Typography>
              <Box sx={{ "& > *": { animation: `${rise} .5s ease both` }, ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`& > *:nth-of-type(${n})`, { animationDelay: `${0.25 + n * 0.07}s` }])) }}>
                {inputs}
              </Box>
              <Typography sx={{ fontFamily: SANS, fontSize: 12, color: INK, mt: 1 }}>Example numbers are filled in. Change them to yours, and results update as you type.</Typography>
            </Box>
            <Box sx={{ background: NAVY, color: "#fff", p: { xs: 3, md: 4.5 }, position: "relative", overflow: "hidden" }}>
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  top: -120,
                  right: -120,
                  width: 340,
                  height: 340,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(62,190,134,0.22) 0%, rgba(62,190,134,0) 65%)",
                  animation: `${drift} 14s ease-in-out infinite`,
                  pointerEvents: "none",
                }}
              />
              <Box sx={{ position: "relative" }}>{results}</Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* How to read it + CTA */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 7, md: 9 } }}>
        <Box sx={{ maxWidth: 1080, mx: "auto", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" }, gap: { xs: 4, md: 6 }, alignItems: "center" }}>
          <Box>
            <Typography component="h2" sx={{ fontFamily: SANS, fontSize: { xs: 22, md: 26 }, fontWeight: 700, color: NAVY, letterSpacing: "-0.02em", mb: 2 }}>
              {explain.title}
            </Typography>
            {explain.points.map((p, i) => (
              <Reveal key={p} delay={i * 0.1}>
                <Box sx={{ display: "flex", gap: 1.25, mb: 1.25 }}>
                  <Box component="span" sx={{ color: GREEN, fontWeight: 700 }}>✓</Box>
                  <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, lineHeight: 1.6 }}>{p}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
          <Reveal delay={0.2}>
          <Box sx={{ background: "#f5f7fb", border: "1px solid #e3e8ef", borderRadius: "18px", p: { xs: 3, md: 4 } }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: NAVY }}>Want this on your real numbers, every month?</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: 14.5, color: INK, lineHeight: 1.6, mt: 1 }}>
              A calculator gives you a snapshot. We build it into your daily P&amp;L and cash forecast, so you always know where you stand.
            </Typography>
            <Button
              component={Link}
              href="/book-consultation"
              sx={{ mt: 2.5, fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 15, borderRadius: "10px", px: 3, py: 1.1, background: NAVY, color: "#fff", "&:hover": { background: "#14213a" } }}
            >
              Book a Free Call
            </Button>
          </Box>
          </Reveal>
        </Box>
      </Box>
    </Box>
  );
}
