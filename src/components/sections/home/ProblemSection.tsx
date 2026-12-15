"use client";

import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const MINT = "#3EBE86";
const RED = "#ff6b6b";

const rise = keyframes`from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; }`;
const mark = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

const PROBLEMS: [string, string][] = [
  ["You're scaling ads that", "lose money on every order."],
  ["Revenue is up, but", "cash keeps running short."],
  ["Your numbers arrive", "a month too late."],
  ["Investors ask questions", "you can't answer with confidence."],
];

function useSeen<T extends Element>(threshold = 0.5) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

function Line({ n, lead, hit }: { n: number; lead: string; hit: string }) {
  const { ref, seen } = useSeen<HTMLDivElement>(0.6);
  return (
    <Box
      ref={ref}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "40px 1fr", md: "72px 1fr" },
        alignItems: "baseline",
        py: { xs: 2.5, md: 3.5 },
        borderTop: n ? "1px solid rgba(255,255,255,0.1)" : "none",
        opacity: 0,
        animation: seen ? `${rise} .8s cubic-bezier(.2,.8,.2,1) both` : "none",
      }}
    >
      <Typography sx={{ fontFamily: SANS, fontSize: { xs: 13, md: 15 }, fontWeight: 700, color: RED, letterSpacing: "0.08em" }}>0{n + 1}</Typography>
      <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.6rem", sm: "2.2rem", md: "3rem" }, lineHeight: 1.15, letterSpacing: "-0.03em", color: "rgba(255,255,255,0.55)" }}>
        {lead}{" "}
        <Box component="span" sx={{ position: "relative", color: "#fff", whiteSpace: { md: "nowrap" } }}>
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              position: "absolute",
              left: "-0.08em",
              right: "-0.08em",
              bottom: "0.04em",
              height: "0.16em",
              borderRadius: "4px",
              background: RED,
              transformOrigin: "left",
              transform: "scaleX(0)",
              animation: seen ? `${mark} .7s cubic-bezier(.4,0,.2,1) .45s both` : "none",
            }}
          />
          <Box component="span" sx={{ position: "relative" }}>{hit}</Box>
        </Box>
      </Typography>
    </Box>
  );
}

export default function ProblemSection() {
  const head = useSeen<HTMLDivElement>(0.4);
  const end = useSeen<HTMLDivElement>(0.6);

  return (
    <Box component="section" sx={{ px: { xs: 1.5, md: 3 }, py: { xs: 2, md: 3 }, background: "#f5f7fb" }}>
      <Box
        sx={{
          maxWidth: 1240,
          mx: "auto",
          borderRadius: { xs: "22px", md: "32px" },
          background: `radial-gradient(ellipse at 90% 0%, rgba(255,107,107,0.14), transparent 55%), ${NAVY}`,
          px: { xs: 3, md: 9 },
          py: { xs: 7, md: 11 },
        }}
      >
        <Box ref={head.ref} sx={{ opacity: 0, animation: head.seen ? `${rise} .7s ease both` : "none" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", color: RED }}>SOUND FAMILIAR?</Typography>
        </Box>

        <Box sx={{ mt: { xs: 3, md: 4 } }}>
          {PROBLEMS.map(([lead, hit], i) => (
            <Line key={hit} n={i} lead={lead} hit={hit} />
          ))}
        </Box>

        <Box
          ref={end.ref}
          sx={{
            mt: { xs: 4, md: 6 },
            pt: { xs: 4, md: 5 },
            borderTop: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { md: "center" },
            gap: 2,
            opacity: 0,
            animation: end.seen ? `${rise} .8s ease both` : "none",
          }}
        >
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 17, md: 20 }, color: "rgba(255,255,255,0.7)" }}>
            Every month this goes on, it quietly costs you.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 22, md: 28 }, fontWeight: 700, color: MINT, letterSpacing: "-0.02em" }}>
            That&apos;s exactly what we fix. ↓
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
