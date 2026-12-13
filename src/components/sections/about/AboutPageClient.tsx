"use client";

import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;

const draw = keyframes`from { stroke-dashoffset: 2200; } to { stroke-dashoffset: 0; }`;
const fadeUp = keyframes`from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; }`;
const drift = keyframes`from { transform: translateX(0); } to { transform: translateX(-60px); }`;
const twinkle = keyframes`0%, 100% { opacity: 0.25; } 50% { opacity: 0.9; }`;
const wave = keyframes`0%, 100% { transform: skewY(0deg); } 50% { transform: skewY(-8deg); }`;
const pop = keyframes`from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: scale(1); }`;

const STARS = [
  [180, 90], [320, 160], [470, 70], [640, 130], [760, 60], [900, 150],
  [1040, 80], [1180, 120], [1330, 60], [1480, 140], [560, 210], [1120, 210],
];

const NUMBERS = [
  { value: "150+", label: "financial models built" },
  { value: "50+", label: "founders and companies" },
  { value: "10+", label: "countries" },
  { value: "2024", label: "the year Merraki started" },
];

const PRINCIPLES = [
  {
    title: "Numbers you can act on",
    text: "Every model, P&L or dashboard we build has to answer a real question: can we spend more on ads, hire, or raise? If it doesn't change a decision, it doesn't make the cut.",
  },
  {
    title: "Built in your tools",
    text: "We work in your own Sheets or Excel, connected to the platforms you already use, so the numbers stay yours long after the project ends.",
  },
  {
    title: "Plain language",
    text: "No jargon and no 40-tab files nobody opens. We explain what the numbers mean and what to do about them.",
  },
];

const para = {
  fontFamily: SANS,
  fontSize: {
    xs: "0.92rem",
    sm: "0.98rem",
    md: "1.05rem",
  },
  lineHeight: {
    xs: 1.75,
    sm: 1.8,
    md: 1.9,
  },
  color: "#111",
  mb: {
    xs: 3,
    sm: 3.5,
    md: 4,
  },
  textAlign: "center" as const,
};

const sectionTitle = {
  textAlign: "center",
  fontFamily: SANS,
  fontWeight: 600,
  fontSize: {
    xs: "2rem",
    sm: "2.5rem",
    md: "3.5rem",
    lg: "4rem",
  },
  lineHeight: 1.15,
  color: "#000",
  mb: {
    xs: 5,
    sm: 6,
    md: 8,
  },
};

const buttonStyle = {
  background: "#253957",
  color: "#fff",
  textTransform: "none",
  fontFamily: SANS,
  fontSize: {
    xs: "0.85rem",
    sm: "0.9rem",
    md: "0.95rem",
  },
  px: {
    xs: 3,
    sm: 3.5,
    md: 4,
  },
  py: {
    xs: 1,
    sm: 1.1,
    md: 1.2,
  },
  minWidth: 110,
  borderRadius: "4px",
  "&:hover": {
    background: "#1e2f47",
  },
};

export function AboutPageClient() {
  return (
    <Box
      sx={{
        background: "#f5f7fb",
        width: "100%",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* ================= HERO ================= */}
      <Box
        sx={{
          width: "100%",
          pt: {
            xs: 0,
            sm: 1,
            md: 2,
          },
          pb: {
            xs: 1,
            sm: 2,
            md: 4,
          },
          px: {
            xs: 0.75,
            sm: 1.5,
            md: 2,
            lg: 3,
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: "1600px",
            mx: "auto",

            // More reliable than vh on mobile browsers.
            height: {
              xs: "clamp(420px, 72svh, 620px)",
              sm: "clamp(500px, 75svh, 700px)",
              md: "clamp(580px, 82svh, 820px)",
              lg: "clamp(650px, 84svh, 900px)",
            },

            minHeight: {
              xs: 420,
              sm: 500,
              md: 580,
            },

            borderRadius: {
              xs: "12px",
              sm: "16px",
              md: "20px",
            },

            overflow: "hidden",
            boxShadow: {
              xs: "0 10px 30px rgba(0,0,0,0.07)",
              md: "0 20px 60px rgba(0,0,0,0.08)",
            },

            display: "flex",
            alignItems: "center",
          }}
        >
          {/* ANIMATED BACKDROP */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(160deg, #1b2b42 0%, #253957 55%, #2e4a6b 100%)",
              "@media (prefers-reduced-motion: reduce)": { "& *": { animation: "none !important" } },
            }}
          >
            <Box
              component="svg"
              viewBox="0 0 1600 600"
              preserveAspectRatio="xMidYMax slice"
              sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {STARS.map(([x, y], i) => (
                <Box
                  component="circle"
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r={i % 3 === 0 ? 2.2 : 1.5}
                  fill="#ffffff"
                  sx={{ animation: `${twinkle} ${3 + (i % 4)}s ease-in-out ${i * 0.4}s infinite` }}
                />
              ))}
              <Box component="g" sx={{ animation: `${drift} 28s ease-in-out infinite alternate` }}>
                <path
                  d="M-100 600 L120 380 L260 450 L430 300 L560 390 L740 250 L900 360 L1060 240 L1220 330 L1400 220 L1700 400 L1700 600 Z"
                  fill="rgba(255,255,255,0.05)"
                />
              </Box>
              <path
                d="M-50 600 L150 440 L300 500 L470 370 L640 470 L820 340 L980 450 L1150 320 L1290 170 L1420 300 L1650 430 L1650 600 Z"
                fill="rgba(255,255,255,0.08)"
              />
              <path
                d="M0 600 L0 540 L200 500 L380 545 L560 480 L760 530 L960 470 L1160 520 L1360 490 L1600 530 L1600 600 Z"
                fill="#172538"
              />
              <Box
                component="path"
                d="M40 520 C180 500 260 470 360 450 S540 430 640 400 S820 330 940 320 S1140 250 1290 172"
                fill="none"
                stroke="#8FCFB0"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="2200"
                sx={{ animation: `${draw} 3.6s cubic-bezier(.4,0,.2,1) 0.4s both` }}
              />
              {[[360, 450], [640, 400], [940, 320]].map(([x, y], i) => (
                <Box
                  component="circle"
                  key={`d${x}`}
                  cx={x}
                  cy={y}
                  r={6}
                  fill="#8FCFB0"
                  sx={{ transformOrigin: `${x}px ${y}px`, animation: `${pop} 0.5s ease-out ${1.2 + i * 0.8}s both` }}
                />
              ))}
              <Box component="g" sx={{ animation: `${pop} 0.6s ease-out 3.9s both`, transformOrigin: "1290px 172px" }}>
                <line x1="1290" y1="172" x2="1290" y2="112" stroke="#ffffff" strokeWidth={3} />
                <Box
                  component="path"
                  d="M1290 112 L1336 124 L1290 138 Z"
                  fill="#8FCFB0"
                  sx={{ transformOrigin: "1290px 125px", animation: `${wave} 2.6s ease-in-out 4.5s infinite` }}
                />
              </Box>
            </Box>
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: {
                  xs: "linear-gradient(180deg, rgba(23,37,56,0.55) 0%, rgba(23,37,56,0) 55%)",
                  md: "linear-gradient(90deg, rgba(23,37,56,0.65) 0%, rgba(23,37,56,0) 55%)",
                },
              }}
            />
          </Box>

          {/* HERO CONTENT */}
          <Box
            sx={{
              position: "absolute",
              top: { xs: 40, sm: 56, md: "50%" },
              transform: { md: "translateY(-50%)" },
              left: { xs: 20, sm: 40, md: 72, lg: 96 },
              right: { xs: 20, sm: "auto" },
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              maxWidth: { xs: "100%", sm: 460, md: 560 },
              animation: `${fadeUp} 1s ease-out both`,
            }}
          >
            <Typography
              sx={{
                fontFamily: SANS,
                fontWeight: 400,
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.2rem",
                  md: "3.2rem",
                  lg: "3.5rem",
                },
                lineHeight: {
                  xs: 1.15,
                  md: 1.15,
                },
                color: "#fff",
                textAlign: "left",
                mb: {
                  xs: 1.5,
                  sm: 1.75,
                  md: 2,
                },

                // Prevent text from becoming too large
                // on very wide screens.
                maxWidth: "100%",

                "& span": {
                  fontWeight: 700,
                },
              }}
            >
              Hi, We&apos;re <span>Merraki</span>
            </Typography>

            <Typography
              sx={{
                fontFamily: SANS,
                fontSize: {
                  xs: "0.82rem",
                  sm: "0.9rem",
                  md: "1.02rem",
                  lg: "1.05rem",
                },
                color: "rgba(255,255,255,0.94)",
                lineHeight: {
                  xs: 1.6,
                  sm: 1.65,
                  md: 1.7,
                },
                textAlign: "left",
                width: "100%",
              }}
            >
              &lsquo;Meraki&rsquo; means{" "}
              <Box component="span" sx={{ fontWeight: 700 }}>
                doing something with soul
              </Box>
              <br />
              And we bring that same intent to your
              <br />
              finances — helping you make better
              <br />
              decisions and stay in control.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ================= STORY ================= */}
      <Box
        sx={{
          py: { xs: 6, sm: 8, md: 11, lg: 13 },
          px: { xs: 2, sm: 3, md: 4 },
          textAlign: "center",
          background: "#f5f7fb",
        }}
      >
        <Typography component="h1" sx={sectionTitle}>
          Why Merraki exists
        </Typography>

        <Box sx={{ width: "100%", maxWidth: { xs: "100%", sm: 680, md: 780, lg: 820 }, mx: "auto" }}>
          <Typography sx={para}>
            Most founders don&apos;t fail from lack of effort. They fail because
            the numbers arrive too late, or say too little, to guide the next
            decision.
          </Typography>
          <Typography sx={para}>
            Merraki started in 2024 to fix that. We build the financial models,
            daily P&amp;Ls and dashboards that show founders what their business
            really earns, from profit per order to cash runway, so they can grow
            with confidence instead of guesswork.
          </Typography>
          <Typography sx={{ ...para, mb: 0 }}>
            Today we work with ecommerce brands and early-stage startups across
            10+ countries.
          </Typography>
        </Box>
      </Box>

      {/* ================= NUMBERS ================= */}
      <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, pb: { xs: 6, md: 10 } }}>
        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" },
            gap: { xs: 2, md: 3 },
          }}
        >
          {NUMBERS.map((n) => (
            <Box
              key={n.label}
              sx={{ background: "#fff", borderRadius: "16px", p: { xs: 2.5, md: 3.5 }, textAlign: "center", boxShadow: "0 1px 0 #e3e8ef" }}
            >
              <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.8rem", md: "2.4rem" }, color: "#253957", lineHeight: 1.1 }}>
                {n.value}
              </Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: "0.85rem", md: "0.95rem" }, color: "#555", mt: 0.75 }}>
                {n.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ================= HOW WE WORK ================= */}
      <Box sx={{ py: { xs: 6, sm: 8, md: 10 }, px: { xs: 2, sm: 3, md: 4 }, background: "#fff" }}>
        <Typography component="h2" sx={sectionTitle}>
          How we work
        </Typography>
        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 3, md: 4 },
          }}
        >
          {PRINCIPLES.map((p, i) => (
            <Box key={p.title} sx={{ background: "#f5f7fb", borderRadius: "16px", p: { xs: 3, md: 4 } }}>
              <Typography sx={{ fontFamily: SANS, fontWeight: 700, color: "#2f7a5b", fontSize: "0.9rem", mb: 1.5 }}>
                0{i + 1}
              </Typography>
              <Typography component="h3" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.15rem", md: "1.3rem" }, color: "#111", mb: 1.25 }}>
                {p.title}
              </Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: "0.92rem", md: "1rem" }, lineHeight: 1.75, color: "#333" }}>
                {p.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ================= FOUNDER NOTE ================= */}
      <Box sx={{ py: { xs: 6, sm: 8, md: 11 }, px: { xs: 2, sm: 3, md: 4 } }}>
        <Box
          sx={{
            maxWidth: 820,
            mx: "auto",
            background: "#fff",
            borderRadius: { xs: "16px", md: "20px" },
            p: { xs: 3.5, sm: 5, md: 7 },
            boxShadow: { xs: "0 10px 30px rgba(0,0,0,0.05)", md: "0 20px 60px rgba(0,0,0,0.06)" },
          }}
        >
          <Typography sx={{ fontFamily: SANS, fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#2f7a5b", mb: 2 }}>
            A note from our founder
          </Typography>
          <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 600, fontSize: { xs: "1.6rem", md: "2.2rem" }, lineHeight: 1.2, color: "#111", mb: { xs: 3, md: 4 } }}>
            Every founder deserves numbers they can trust.
          </Typography>
          <Box sx={{ "& p": { fontFamily: SANS, fontSize: { xs: "0.95rem", md: "1.05rem" }, lineHeight: 1.85, color: "#222", mb: 2.5 } }}>
            <Typography component="p">
              I&apos;ve spent the last few years building financial models for
              founders: more than 150 of them, across ecommerce, SaaS,
              healthcare, fintech and more. The pattern I see again and again is
              simple. Good businesses make expensive decisions because the
              numbers are late, messy or missing.
            </Typography>
            <Typography component="p">
              A brand scales its ad spend on a “good” ROAS that is actually below
              break-even. A startup raises without knowing its real runway.
              Nobody is careless; they just can&apos;t see clearly.
            </Typography>
            <Typography component="p">
              That&apos;s why Merraki exists. We give founders a clear view of
              what each order, each month and each decision really leaves them,
              in plain language, in tools they already use. When the numbers are
              clear, the next step usually is too.
            </Typography>
            <Typography component="p" sx={{ mb: "0 !important" }}>
              If that sounds like what you need, I&apos;d love to talk.
            </Typography>
          </Box>
          <Box sx={{ mt: { xs: 3.5, md: 4.5 }, pt: 3, borderTop: "1px solid #e3e8ef" }}>
            <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.05rem", md: "1.15rem" }, color: "#111" }}>
              Parag Bhutani
            </Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: "0.95rem", color: "#666", mt: 0.25 }}>
              Founder, Merraki Solutions
            </Typography>
          </Box>
        </Box>

        <Box sx={{ textAlign: "center", mt: { xs: 5, md: 7 } }}>
          <Button href="/book-consultation" sx={{ ...buttonStyle, px: { xs: 3.5, md: 5 }, py: { xs: 1.2, md: 1.5 }, fontSize: { xs: "0.95rem", md: "1rem" } }}>
            Book a free consultation call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default AboutPageClient;
