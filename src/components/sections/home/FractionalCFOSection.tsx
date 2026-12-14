"use client";

import { Box, Typography, Button } from "@mui/material";
import Link from "next/link";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;

export function FractionalCFOSection() {
  return (
    <Box
      sx={{
        pt: 0,
        pb: { xs: 4, md: 6 },
        px: { xs: 1, md: 2 },
        background: "#f5f7fb",
        mt: { xs: -4, md: -10 }, // slightly safer on mobile
      }}
    >
      {/* CARD */}
      <Box
        sx={{
          position: "relative",
          minHeight: { xs: "auto", md: "90vh" }, // 🔥 FIX
          height: { md: "90vh" }, // keep desktop same
          maxWidth: "1400px",
          mx: "auto",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >
        {/* IMAGE */}
        <Box
          component="img"
          src="https://res.cloudinary.com/dalsvy7qk/image/upload/v1778273832/mountain_lk8xc5.jpg"
          alt="mountain"
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.85) contrast(1.05)",
          }}
        />

        {/* OVERLAY */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.1) 60%, transparent 100%)",
          }}
        />

        {/* CONTENT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            px: { xs: 2, md: 6 },
            py: { xs: 6, md: 0 },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: { xs: "1.6rem", md: "2.6rem" },
              color: "#253957",
              mb: 1.5,
            }}
          >
            Your finance team, without the full-time hire
          </Typography>

          <Typography
            sx={{
              fontFamily: SANS,
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              color: "#253957",
              maxWidth: 640,
              lineHeight: 1.7,
              mb: { xs: 4, md: 5 },
            }}
          >
            A part-time CFO who knows your business model and keeps your numbers clear, every month.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: { xs: 2, md: 3 },
              width: "100%",
              maxWidth: 880,
              mb: { xs: 4, md: 5 },
            }}
          >
            {[
              {
                title: "For ecommerce brands",
                items: [
                  "Daily P&L across your store and marketplaces",
                  "Profit per order and break-even ROAS",
                  "Cash flow and inventory planning",
                  "Monthly review call",
                ],
              },
              {
                title: "For SaaS companies",
                items: [
                  "MRR, churn and cohort tracking",
                  "Cash runway and burn plan",
                  "Financial model for fundraising",
                  "Investor-ready reporting",
                ],
              },
            ].map((card) => (
              <Box
                key={card.title}
                sx={{
                  textAlign: "left",
                  background: "rgba(255,255,255,0.82)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.9)",
                  borderRadius: "14px",
                  boxShadow: "0 12px 32px rgba(15,26,46,0.10)",
                  px: { xs: 2.5, md: 3.5 },
                  py: { xs: 2.5, md: 3 },
                  transition: "transform .25s ease",
                  "&:hover": { transform: "translateY(-4px)" },
                }}
              >
                <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.05rem", md: "1.2rem" }, color: "#253957", mb: 1.75 }}>
                  {card.title}
                </Typography>
                <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
                  {card.items.map((t) => (
                    <Box
                      component="li"
                      key={t}
                      sx={{ display: "flex", gap: 1.25, alignItems: "flex-start", mb: 1.1, fontFamily: SANS, fontSize: { xs: "0.9rem", md: "0.95rem" }, color: "#253957", lineHeight: 1.5 }}
                    >
                      <Box sx={{ mt: "8px", width: 7, height: 7, borderRadius: "50%", background: "#2F9E6E", flexShrink: 0 }} />
                      {t}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>

          <Button
            component={Link}
            href="/book-consultation"
            sx={{
              textTransform: "none",
              borderRadius: 0,
              background: "#253957",
              color: "#fff",
              px: 3.5,
              py: 1.3,
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: "0.95rem",
              "&:hover": { background: "#1e2f47" },
            }}
          >
            Book a Free Call
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default FractionalCFOSection;
