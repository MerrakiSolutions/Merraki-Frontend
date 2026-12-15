"use client";

import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;

const draw = keyframes`from { stroke-dashoffset: 2000; } to { stroke-dashoffset: 0; }`;
const fadeUp = keyframes`from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; }`;
const rise = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;
const pop = keyframes`from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: scale(1); }`;
const breathe = keyframes`0%, 100% { opacity: 0.55; } 50% { opacity: 1; }`;

// Bars on the right of the hero: x position and height (viewBox 1600x600, baseline y=520)
const BARS = [
  [860, 120], [940, 150], [1020, 135], [1100, 190], [1180, 175],
  [1260, 240], [1340, 225], [1420, 290], [1500, 330],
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
              xs: "clamp(440px, 62svh, 520px)",
              sm: "clamp(500px, 75svh, 700px)",
              md: "clamp(580px, 82svh, 820px)",
              lg: "clamp(650px, 84svh, 900px)",
            },

            minHeight: {
              xs: 420,
              sm: 500,
              md: 580,
            },

            overflow: "hidden",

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
              "@media (prefers-reduced-motion: reduce)": { "& *": { animation: "none !important" } },
            }}
          >
            <Box
              component="svg"
              viewBox="0 0 1600 600"
              preserveAspectRatio="xMaxYMax slice"
              sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: { xs: "none", sm: "block" } }}
            >
              <line x1="0" y1="520" x2="1600" y2="520" stroke="rgba(37,57,87,0.18)" strokeWidth={1} />
              {BARS.map(([x, h], i) => (
                <Box
                  component="rect"
                  key={x}
                  x={x - 26}
                  y={520 - h}
                  width={52}
                  height={h}
                  rx={6}
                  fill={i === BARS.length - 1 ? "#2f7a5b" : "#e6ebf2"}
                  sx={{
                    transformOrigin: `${x}px 520px`,
                    animation: `${rise} 0.9s cubic-bezier(.2,.8,.2,1) ${0.2 + i * 0.12}s both`,
                  }}
                />
              ))}
              <Box
                component="path"
                d="M60 470 C220 455 360 440 520 420 S760 390 860 370 S1020 345 1100 300 S1260 262 1340 250 S1460 200 1500 160"
                fill="none"
                stroke="#2f7a5b"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="2000"
                sx={{ animation: `${draw} 3s cubic-bezier(.4,0,.2,1) 1.2s both` }}
              />
              {[[860, 370], [1100, 300], [1340, 250]].map(([x, y], i) => (
                <Box
                  component="circle"
                  key={`d${x}`}
                  cx={x}
                  cy={y}
                  r={5}
                  fill="#2f7a5b"
                  sx={{ transformOrigin: `${x}px ${y}px`, animation: `${pop} 0.4s ease-out ${2 + i * 0.6}s both` }}
                />
              ))}
              <Box component="g" sx={{ transformOrigin: "1500px 160px", animation: `${pop} 0.5s ease-out 4.1s both` }}>
                <Box
                  component="circle"
                  cx={1500}
                  cy={160}
                  r={16}
                  fill="rgba(47,122,91,0.18)"
                  sx={{ animation: `${breathe} 2.8s ease-in-out 4.6s infinite` }}
                />
                <circle cx="1500" cy="160" r="7" fill="#2f7a5b" />
              </Box>
            </Box>
          </Box>

          {/* Phone: the same chart, whole and smaller, along the bottom */}
          <Box
            aria-hidden="true"
            component="svg"
            viewBox="0 0 1600 600"
            preserveAspectRatio="xMidYMax meet"
            sx={{ display: { xs: "block", sm: "none" }, position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: "46%" }}
          >
            <line x1="0" y1="520" x2="1600" y2="520" stroke="rgba(37,57,87,0.18)" strokeWidth={3} />
            {BARS.map(([x, h], i) => (
              <Box
                component="rect"
                key={`m${x}`}
                x={x - 30}
                y={520 - h}
                width={60}
                height={h}
                rx={8}
                fill={i === BARS.length - 1 ? "#2f7a5b" : "#e6ebf2"}
                sx={{ transformOrigin: `${x}px 520px`, animation: `${rise} 0.9s cubic-bezier(.2,.8,.2,1) ${0.2 + i * 0.1}s both` }}
              />
            ))}
            <Box
              component="path"
              d="M60 470 C220 455 360 440 520 420 S760 390 860 370 S1020 345 1100 300 S1260 262 1340 250 S1460 200 1500 160"
              fill="none"
              stroke="#2f7a5b"
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="2000"
              sx={{ animation: `${draw} 2.6s cubic-bezier(.4,0,.2,1) 1s both` }}
            />
            <circle cx="1500" cy="160" r="16" fill="#2f7a5b" />
          </Box>

          {/* HERO CONTENT */}
          <Box
            sx={{
              position: "absolute",
              top: { xs: 40, sm: 56, md: 88, lg: 104 },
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
                  xs: "2.3rem",
                  sm: "2.2rem",
                  md: "3.2rem",
                  lg: "3.5rem",
                },
                lineHeight: {
                  xs: 1.15,
                  md: 1.15,
                },
                color: "#1b2b42",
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
                  xs: "1rem",
                  sm: "0.9rem",
                  md: "1.02rem",
                  lg: "1.05rem",
                },
                color: "#3a4652",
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
              .
              <Box component="br" sx={{ display: { xs: "none", sm: "block" } }} />{" "}
              And we bring that same intent to your{" "}
              <Box component="br" sx={{ display: { xs: "none", sm: "block" } }} />
              finances, helping you make better{" "}
              <Box component="br" sx={{ display: { xs: "none", sm: "block" } }} />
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
            really earns, from profit per order to MRR, churn and cash runway,
            so they can grow with confidence instead of guesswork.
          </Typography>
          <Typography sx={{ ...para, mb: 0 }}>
            Today we focus on two kinds of businesses: ecommerce and D2C brands,
            and SaaS companies, across 10+ countries.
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
              founders, more than 150 of them. Today I focus on two kinds of
              businesses: ecommerce brands and SaaS companies. The pattern I see
              again and again is simple. Good businesses make expensive decisions because the
              numbers are late, messy or missing.
            </Typography>
            <Typography component="p">
              A brand scales its ad spend on a “good” ROAS that is actually below
              break-even. A SaaS company raises without knowing its real churn or
              runway.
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
