"use client";

import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const MINT = "#3EBE86";

const draw = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;
const rise = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const dotIn = keyframes`from { opacity: 0; transform: scale(0); } to { opacity: 1; transform: scale(1); }`;

export default function ClosingCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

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
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const anim = (delay: number) => ({
    opacity: 0,
    animation: inView ? `${rise} .7s cubic-bezier(.2,.8,.2,1) ${delay}s both` : "none",
  });

  return (
    <Box component="section" sx={{ background: "#fff", px: { xs: 2, md: 3 }, pb: { xs: 3, md: 4 }, pt: { xs: 2, md: 4 } }}>
      <Box
        ref={ref}
        sx={{
          position: "relative",
          overflow: "hidden",
          maxWidth: 1240,
          mx: "auto",
          borderRadius: { xs: "20px", md: "28px" },
          background: `radial-gradient(ellipse at 80% 0%, rgba(62,190,134,0.16), transparent 55%), ${NAVY}`,
          px: { xs: 3, md: 8 },
          pt: { xs: 8, md: 11 },
          pb: { xs: 14, md: 17 },
          textAlign: "center",
        }}
      >
        {/* Rising line along the bottom */}
        <Box
          component="svg"
          viewBox="0 0 1240 200"
          preserveAspectRatio="none"
          aria-hidden="true"
          sx={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: { xs: 110, md: 170 }, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ctaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={MINT} stopOpacity="0.18" />
              <stop offset="100%" stopColor={MINT} stopOpacity="0" />
            </linearGradient>
          </defs>
          {inView && (
            <>
              <Box
                component="path"
                d="M0 175 C 180 172, 300 160, 420 140 S 700 120, 860 82 S 1100 40, 1240 22 L 1240 200 L 0 200 Z"
                fill="url(#ctaFill)"
                sx={{ opacity: 0, animation: `${rise} 1s ease 1.2s both` }}
              />
              <Box
                component="path"
                d="M0 175 C 180 172, 300 160, 420 140 S 700 120, 860 82 S 1100 40, 1240 22"
                fill="none"
                stroke={MINT}
                strokeWidth={3}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                sx={{ animation: `${draw} 2s cubic-bezier(.4,0,.2,1) .2s both` }}
              />
            </>
          )}
        </Box>
        {inView && (
          <Box
            sx={{
              position: "absolute",
              right: { xs: 6, md: 10 },
              bottom: { xs: 110 * (178 / 200) - 6, md: 170 * (178 / 200) - 8 },
              width: { xs: 12, md: 16 },
              height: { xs: 12, md: 16 },
              borderRadius: "50%",
              background: MINT,
              boxShadow: "0 0 0 6px rgba(62,190,134,0.2)",
              animation: `${dotIn} .4s ease-out 2.1s both`,
            }}
          />
        )}

        <Box sx={{ position: "relative", maxWidth: 720, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: MINT, mb: 2, ...anim(0) }}>
            FREE 30-MINUTE CALL
          </Typography>
          <Typography
            component="h2"
            sx={{
              fontFamily: SANS,
              fontWeight: 700,
              color: "#fff",
              fontSize: { xs: "1.9rem", md: "3rem" },
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              ...anim(0.12),
            }}
          >
            Know your numbers before your next big decision.
          </Typography>
          <Typography
            sx={{
              fontFamily: SANS,
              color: "rgba(255,255,255,0.72)",
              fontSize: { xs: 15, md: 17 },
              lineHeight: 1.6,
              mt: 2.5,
              maxWidth: 540,
              mx: "auto",
              ...anim(0.24),
            }}
          >
            Tell us about your business. We&apos;ll show you where your profit and cash are going, and what to fix first.
          </Typography>

          <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap", mt: 4.5, ...anim(0.36) }}>
            <Button
              component={Link}
              href="/book-consultation"
              sx={{
                fontFamily: SANS,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 15,
                borderRadius: "10px",
                px: 3.5,
                py: 1.3,
                background: "#fff",
                color: NAVY,
                "&:hover": { background: "#e8eef5" },
              }}
            >
              Book a Free Call
            </Button>
            <Button
              component="a"
              href="mailto:info@merrakisolutions.com"
              sx={{
                fontFamily: SANS,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 15,
                borderRadius: "10px",
                px: 3.5,
                py: 1.3,
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)",
                "&:hover": { borderColor: "#fff", background: "rgba(255,255,255,0.06)" },
              }}
            >
              Email us
            </Button>
          </Box>

          <Typography sx={{ fontFamily: SANS, fontSize: 13, color: "rgba(255,255,255,0.55)", mt: 2.5, ...anim(0.48) }}>
            No commitment · Ecommerce &amp; SaaS founders
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
