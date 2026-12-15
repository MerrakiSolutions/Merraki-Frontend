"use client";

import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";
const RED = "#d64545";

const rise = keyframes`from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; }`;
const drop = keyframes`
  0% { opacity: 0; transform: translateY(-26px) scale(.96); }
  60% { opacity: 1; transform: translateY(3px) scale(1); }
  100% { opacity: 1; transform: none; }
`;

type Note = { app: string; tag: string; color: string; title: string; body: string; time: string; bad: boolean };

// Example notifications for an illustrative ecommerce founder.
const NOTES: Note[] = [
  { app: "Ads Manager", tag: "AD", color: "#3b5bdb", title: "ROAS 3.2x this week", body: "Your best week yet. Scale your budget?", time: "9:02", bad: false },
  { app: "Store", tag: "ST", color: GREEN, title: "Revenue up 42% this month", body: "New record: 412 orders yesterday.", time: "9:15", bad: false },
  { app: "Bank", tag: "BK", color: RED, title: "Low balance alert", body: "Your balance is below $10,000.", time: "11:40", bad: true },
  { app: "Supplier", tag: "SP", color: "#c27c0e", title: "Invoice due Friday", body: "Stock order #2041: $140,000.", time: "13:05", bad: true },
  { app: "Accountant", tag: "AC", color: "#6b7280", title: "November P&L is ready", body: "Sent 26 December.", time: "16:20", bad: true },
];

const STEP = 1250;

function Phone({ go }: { go: boolean }) {
  const [count, setCount] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const buzzNow = () =>
    frame.current?.animate(
      [{ transform: "rotate(0)" }, { transform: "rotate(-1.6deg)" }, { transform: "rotate(1.6deg)" }, { transform: "rotate(-1deg)" }, { transform: "rotate(1deg)" }, { transform: "rotate(0)" }],
      { duration: 450, easing: "ease" },
    );

  useEffect(() => {
    if (!go) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCount(NOTES.length);
      return;
    }
    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      setCount(0);
      timers = NOTES.map((n, i) =>
        setTimeout(() => {
          setCount(i + 1);
          if (n.bad) buzzNow();
        }, 600 + i * STEP),
      );
      // replay the day after a pause
      timers.push(setTimeout(run, 600 + NOTES.length * STEP + 6500));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [go]);

  const shown = NOTES.slice(0, count).reverse(); // newest on top

  return (
    <Box
      ref={frame}
      sx={{
        width: { xs: 290, md: 320 },
        height: { xs: 590, md: 640 },
        mx: "auto",
        borderRadius: "46px",
        p: "12px",
        background: "#0f1a2b",
        boxShadow: "0 40px 80px rgba(27,43,66,0.28), inset 0 0 0 2px #2a3a52",
      }}
    >
      <Box
        sx={{
          position: "relative",
          height: "100%",
          borderRadius: "36px",
          overflow: "hidden",
          background: "linear-gradient(165deg, #2c4466 0%, #1b2b42 55%, #142033 100%)",
          px: 1.5,
        }}
      >
        {/* Notch */}
        <Box sx={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 96, height: 26, borderRadius: 20, background: "#0f1a2b" }} />
        {/* Clock */}
        <Box sx={{ textAlign: "center", pt: 7, pb: 2.5 }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Monday</Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: 64, fontWeight: 600, color: "#fff", lineHeight: 1, letterSpacing: "-0.03em" }}>9:41</Typography>
        </Box>

        {/* Notifications */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {shown.map((n) => (
            <Box
              key={n.title}
              sx={{
                display: "flex",
                gap: 1.25,
                alignItems: "flex-start",
                p: 1.4,
                borderRadius: "18px",
                background: n.bad ? "rgba(255,255,255,0.94)" : "rgba(255,255,255,0.8)",
                boxShadow: n.bad ? "0 0 0 1.5px rgba(214,69,69,0.55)" : "none",
                animation: `${drop} .55s cubic-bezier(.2,.9,.3,1.2) both`,
              }}
            >
              <Box sx={{ width: 34, height: 34, flexShrink: 0, borderRadius: "9px", background: n.color, color: "#fff", display: "grid", placeItems: "center", fontFamily: SANS, fontSize: 11.5, fontWeight: 700 }}>
                {n.tag}
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                  <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 600, color: INK, textTransform: "uppercase", letterSpacing: "0.04em" }}>{n.app}</Typography>
                  <Typography sx={{ fontFamily: SANS, fontSize: 11, color: "#8a94a6" }}>{n.time}</Typography>
                </Box>
                <Typography sx={{ fontFamily: SANS, fontSize: 14, fontWeight: 700, color: n.bad ? RED : NAVY, lineHeight: 1.3, mt: 0.25 }}>{n.title}</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 12.5, color: INK, lineHeight: 1.35 }}>{n.body}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setGo(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const a = (d: number) => ({ opacity: 0, animation: go ? `${rise} .7s cubic-bezier(.2,.8,.2,1) ${d}s both` : "none" });

  return (
    <Box component="section" sx={{ background: "#fff", px: { xs: 2.5, md: 4 }, py: { xs: 9, md: 12 } }}>
      <Box
        ref={ref}
        sx={{
          maxWidth: 1120,
          mx: "auto",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
          gap: { xs: 6, md: 8 },
          alignItems: "center",
        }}
      >
        <Box>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: RED, mb: 1.5, ...a(0) }}>SOUND FAMILIAR?</Typography>
          <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "2rem", md: "2.55rem" }, lineHeight: 1.08, color: NAVY, letterSpacing: "-0.03em", ...a(0.08) }}>
            Your phone tells the whole story.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 18 }, color: INK, lineHeight: 1.65, mt: 2.5, maxWidth: 520, ...a(0.16) }}>
            The good news comes from your dashboards. The bad news comes from your bank. And the numbers that explain both arrive a month later.
          </Typography>

          <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 1.5, maxWidth: 520 }}>
            {[
              ["Ads look profitable", "but every order can still lose money."],
              ["Sales keep growing", "but cash keeps running short."],
              ["Reports arrive late", "after the decisions are already made."],
            ].map(([a1, a2], i) => (
              <Box key={a1} sx={{ display: "flex", gap: 1.5, alignItems: "baseline", ...a(0.25 + i * 0.1) }}>
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", background: RED, flexShrink: 0, transform: "translateY(-2px)" }} />
                <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 17 }, color: INK }}>
                  <b style={{ color: NAVY }}>{a1},</b> {a2}
                </Typography>
              </Box>
            ))}
          </Box>

          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 20, md: 24 }, fontWeight: 700, color: MINT, letterSpacing: "-0.02em", mt: 4.5, ...a(0.6) }}>
            That&apos;s exactly what we fix. ↓
          </Typography>
        </Box>

        <Box sx={a(0.2)}>
          <Phone go={go} />
        </Box>
      </Box>
    </Box>
  );
}
