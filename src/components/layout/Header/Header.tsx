"use client";

import { useState, useEffect, useRef } from "react";
import { Box, IconButton, Drawer, Collapse } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "next/link";
import { usePathname } from "next/navigation";

// ─── Brand tokens ─────────────────────────────────────────────────────────────

const T = {
  bg: "#F5F7FB",
  surface: "#FFFFFF",
  ink: "#253957",
  inkMuted: "rgba(37,57,87,0.6)",
  inkFaint: "rgba(37,57,87,0.4)",
  border: "rgba(37,57,87,0.08)",
  borderMid: "rgba(37,57,87,0.14)",
} as const;

const SANS = `"DM Sans", system-ui, sans-serif`;

// ─── Nav config ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href?: string;
  desc?: string;
  children?: NavLink[];
}

export const NAV_LINKS: NavLink[] = [
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Fractional CFO", href: "/fractional-cfo", desc: "Your monthly finance partner" },
      { label: "Daily P&L", href: "/daily-pnl", desc: "Profit, every morning" },
      { label: "Fundraising", href: "/fundraising", desc: "Model, valuation and pitch deck" },
      { label: "See all solutions →", href: "/solutions" },
    ],
  },
  { label: "Plans", href: "/pricing" },
  { label: "Calculators", href: "/calculators" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function Header() {
  const pathname = usePathname();

  // Scroll hide
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Desktop dropdown
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<NodeJS.Timeout | null>(null);

  // Mobile drawer
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setVisible(current <= 60 || current < lastScrollY.current);
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };

  const onLeave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const onDropdownEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const toggleExpand = (label: string) =>
    setExpanded((prev) => (prev === label ? null : label));

  const isActive = (href?: string) => {
    if (!href) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <Box
        component="header"
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transform: visible ? "translateY(0)" : "translateY(-100%)",
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
          background: T.bg,
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        <Box
          sx={{
            maxWidth: "1200px",
            mx: "auto",
            px: { xs: 2, md: 4 },
            height: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }} aria-label="Merraki home">
            <Box
              component="img"
              src="/brand/merraki-lockup.svg"
              alt="Merraki"
              sx={{ height: { xs: 26, md: 30 }, width: "auto", display: "block" }}
            />
          </Link>

          {/* Desktop nav */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: "28px",
            }}
          >
            {NAV_LINKS.map((link) => {
              const hasDropdown = !!link.children?.length;
              const isOpen = openMenu === link.label;
              const active = isActive(link.href);

              return (
                <Box
                  key={link.label}
                  onMouseEnter={() => hasDropdown && onEnter(link.label)}
                  onMouseLeave={() => hasDropdown && onLeave()}
                  sx={{
                    position: "relative",
                    height: 70,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Link
                    href={link.href || "#"}
                    style={{
                      fontFamily: SANS,
                      fontSize: "0.9rem",
                      fontWeight: active ? 600 : 500,
                      color: active ? T.ink : T.inkMuted,
                      textDecoration: "none",      // no underline ever
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    {link.label}
                    {hasDropdown && (
                      <ExpandMoreIcon
                        sx={{
                          fontSize: 16,
                          transition: "transform 0.2s",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          color: T.inkFaint,
                        }}
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {hasDropdown && isOpen && (
                    <Box
                      onMouseEnter={onDropdownEnter}
                      onMouseLeave={onLeave}
                      sx={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        minWidth: 260,
                        background: T.surface,
                        border: `1px solid ${T.borderMid}`,
                        borderRadius: "12px",
                        boxShadow: "0 12px 40px rgba(37,57,87,0.10)",
                        py: 1,
                        zIndex: 9999,
                      }}
                    >
                      {link.children!.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href!}
                          style={{
                            display: "block",
                            padding: "10px 16px",
                            fontFamily: SANS,
                            fontSize: "0.875rem",
                            fontWeight: 400,
                            color: T.ink,
                            textDecoration: "none",   // no underline
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.background =
                              "rgba(37,57,87,0.04)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.background =
                              "transparent";
                          }}
                        >
                          <span style={{ display: "block", fontWeight: child.desc ? 600 : 600, color: child.desc ? T.ink : "#2F9E6E" }}>{child.label}</span>
                          {child.desc && (
                            <span style={{ display: "block", fontSize: "0.78rem", color: "#4a5568", marginTop: 2 }}>{child.desc}</span>
                          )}
                        </Link>
                      ))}
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>

          {/* Right side */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {/* Main CTA */}
            <Link href="/book-consultation" style={{ textDecoration: "none" }}>
              <Box
                component="span"
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  px: 2.25,
                  py: "9px",
                  borderRadius: "10px",
                  background: T.ink,
                  color: "#fff",
                  fontFamily: SANS,
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  whiteSpace: "nowrap",
                  transition: "background 0.15s, transform .15s",
                  "&:hover": { background: "#14213a", transform: "translateY(-1px)" },
                }}
              >
                Book a Free Call
              </Box>
            </Link>

            {/* Mobile hamburger */}
            <IconButton
              onClick={() => setMobileOpen(true)}
              sx={{
                display: { xs: "flex", md: "none" },
                color: T.ink,
                width: 38,
                height: 38,
                borderRadius: "9px",
                border: `1px solid ${T.border}`,
              }}
            >
              <MenuIcon sx={{ fontSize: "1.1rem" }} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* ── Mobile drawer ── */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: "82vw",
            maxWidth: 340,
            background: T.bg,
            px: 2.5,
            py: 2,
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        {/* Close button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mb: 2,
          }}
        >
          <IconButton
            onClick={() => setMobileOpen(false)}
            sx={{
              width: 34,
              height: 34,
              borderRadius: "8px",
              border: `1px solid ${T.border}`,
              color: T.inkMuted,
            }}
          >
            <CloseIcon sx={{ fontSize: "1rem" }} />
          </IconButton>
        </Box>

        {/* Links */}
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {NAV_LINKS.map((link) => {
            const hasChildren = !!link.children?.length;
            const active = isActive(link.href);
            const isExpanded = expanded === link.label;

            return (
              <Box
                key={link.label}
                sx={{ borderBottom: `1px solid ${T.border}` }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 1.5,
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    hasChildren
                      ? toggleExpand(link.label)
                      : setMobileOpen(false)
                  }
                >
                  {/* FIX: Link is NOT a child of the clickable Box to avoid
                      nested click conflicts. Styled directly, no underline. */}
                  <Link
                    href={link.href || "#"}
                    style={{
                      fontFamily: SANS,
                      fontWeight: active ? 600 : 500,
                      fontSize: "0.9375rem",
                      color: active ? T.ink : T.inkMuted,
                      textDecoration: "none",    // ← removes blue underline
                    }}
                    onClick={(e) => {
                      // If has children, prevent navigation — just toggle accordion
                      if (hasChildren) e.preventDefault();
                      else setMobileOpen(false);
                    }}
                  >
                    {link.label}
                  </Link>

                  {hasChildren && (
                    <ExpandMoreIcon
                      sx={{
                        fontSize: "1.1rem",
                        color: T.inkFaint,
                        transition: "transform 0.2s",
                        transform: isExpanded
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                    />
                  )}
                </Box>

                {/* Accordion children */}
                <Collapse in={isExpanded}>
                  <Box sx={{ pl: 2, pb: 1.5 }}>
                    {link.children?.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href!}
                        onClick={() => setMobileOpen(false)}
                        style={{
                          display: "block",
                          padding: "7px 0",
                          fontFamily: SANS,
                          fontSize: "0.875rem",
                          fontWeight: 400,
                          color: T.inkMuted,
                          textDecoration: "none",    // ← removes blue underline
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </Box>
                </Collapse>
              </Box>
            );
          })}
        </Box>

        {/* Mobile CTA at bottom */}
        <Box sx={{ mt: "auto", pt: 3, pb: 9 }}>
          <Link
            href="/book-consultation"
            onClick={() => setMobileOpen(false)}
            style={{ textDecoration: "none" }}
          >
            <Box
              component="button"
              sx={{
                width: "100%",
                py: "11px",
                borderRadius: "10px",
                border: "none",
                background: T.ink,
                color: "#fff",
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: "0.95rem",
                cursor: "pointer",
              }}
            >
              Book a Free Call
            </Box>
          </Link>
        </Box>
      </Drawer>
    </>
  );
}