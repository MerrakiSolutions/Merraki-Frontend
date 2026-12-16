"use client";

import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;
const NAVY = "#1b2b42";
const GREEN = "#2f7a5b";
const INK = "#3a4652";

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/merrakisolutions/30min";
const CALENDLY_EMBED = `${CALENDLY_URL}?embed_type=Inline&embed_domain=merrakisolutions.com&hide_gdpr_banner=1&background_color=ffffff&text_color=1b2b42&primary_color=2f7a5b`;

const EMAIL = "info@merrakisolutions.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Enquiry from merrakisolutions.com",
)}&body=${encodeURIComponent(
  "Hi Merraki team,\n\nCompany / website:\nWhat we sell (ecommerce, SaaS, other):\nWhat we need help with:\n\nThanks,\n",
)}`;

const fadeUp = keyframes`from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; }`;

const COVER = [
  "Where your numbers stand today",
  "What is holding back profit or cash",
  "What to fix first, and how we can help",
];

export function BookConsultationClient() {
  return (
    <Box sx={{ background: "#f5f7fb", minHeight: "100vh", fontFamily: SANS }}>
      <Box
        sx={{
          maxWidth: 1240,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          pt: { xs: 6, md: 10 },
          pb: { xs: 8, md: 12 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 5fr) minmax(0, 7fr)" },
          gap: { xs: 5, md: 8 },
          alignItems: "start",
        }}
      >
        {/* LEFT: what the call is */}
        <Box sx={{ animation: `${fadeUp} 0.8s ease-out both`, position: { md: "sticky" }, top: { md: 110 } }}>
          <Typography
            sx={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", color: GREEN, mb: 2 }}
          >
            BOOK A FREE CALL
          </Typography>
          <Typography
            component="h1"
            sx={{
              fontFamily: SANS,
              fontSize: { xs: "2.25rem", md: "3rem" },
              lineHeight: 1.1,
              fontWeight: 700,
              color: NAVY,
              mb: 2.5,
            }}
          >
            Let&apos;s talk about your numbers
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 18 }, lineHeight: 1.65, color: INK, mb: 4 }}>
            A free 30-minute call with a Merraki finance expert. Bring your questions on profit, cash, fundraising or your
            financial model, and leave with clear next steps.
          </Typography>

          <Typography sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 700, color: NAVY, mb: 1.5 }}>
            On the call we&apos;ll cover
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mb: 4 }}>
            {COVER.map((t) => (
              <Box
                component="li"
                key={t}
                sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 1.25, fontSize: 16, color: INK, lineHeight: 1.5 }}
              >
                <Box
                  sx={{ mt: "7px", width: 8, height: 8, borderRadius: "50%", background: GREEN, flexShrink: 0 }}
                />
                {t}
              </Box>
            ))}
          </Box>

          <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, lineHeight: 1.6, mb: 5 }}>
            Best for <strong>ecommerce and D2C brands</strong> and <strong>SaaS companies</strong>.
          </Typography>

          <Box sx={{ borderTop: "1px solid #dfe5ee", pt: 4 }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 17, fontWeight: 700, color: NAVY, mb: 0.75 }}>
              Prefer to write?
            </Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, lineHeight: 1.6, mb: 2.5 }}>
              Email us a few lines about your business and what you need, and we&apos;ll get back to you.
            </Typography>
            <Button
              href={MAILTO}
              variant="outlined"
              sx={{
                fontFamily: SANS,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 15,
                color: NAVY,
                borderColor: NAVY,
                borderRadius: "6px",
                px: 2.5,
                py: 1.1,
                "&:hover": { borderColor: NAVY, background: "rgba(27,43,66,0.05)" },
              }}
            >
              Email us
            </Button>
            <Typography sx={{ fontFamily: SANS, fontSize: 14, color: "#6b7684", mt: 1.5 }}>{EMAIL}</Typography>
          </Box>
        </Box>

        {/* RIGHT: Calendly, booked in one step */}
        <Box
          sx={{
            animation: `${fadeUp} 0.8s ease-out 0.15s both`,
            background: "#fff",
            borderRadius: "16px",
            border: "1px solid #e3e8ef",
            boxShadow: "0 20px 50px rgba(27,43,66,0.06)",
            overflow: "hidden",
          }}
        >
          <Box
            component="iframe"
            title="Book a free 30-minute call with Merraki"
            src={CALENDLY_EMBED}
            loading="lazy"
            sx={{ display: "block", width: "100%", height: { xs: 1000, md: 720 }, border: 0 }}
          />
        </Box>
      </Box>
    </Box>
  );
}
