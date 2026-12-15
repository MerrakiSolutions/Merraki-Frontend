"use client";

import { Box, Container, Typography } from "@mui/material";
import {
  AccessTime as TimeIcon,
  ArrowBack as BackIcon,
} from "@mui/icons-material";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { LOCAL_POSTS } from "@/content/blog/posts";
import { useEffect, useRef, useState } from "react";
import { keyframes } from "@mui/system";

const drawLine = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;

/** Adds the "in" class to article blocks as they scroll into view. */
function useReveal(dep: unknown) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("h2, h3, img, blockquote, ul, ol, table"));
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    els.forEach((e) => e.classList.add("rv"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [dep]);
  return ref;
}

function useSeen<T extends Element>() {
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
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

const T = {
  bg: "#FFFFFF",
  bgPage: "#f5f7fb",
  ink: "#1b2b42",
  inkMid: "#2E2E40",
  inkMuted: "#4a5568",
  inkFaint: "#A0A0B0",
  border: "rgba(10,10,20,0.07)",
  blue: "#2F9E6E",
  bluePale: "#E9F6F0",
  blueDim: "rgba(47,158,110,0.07)",
};

const SANS = '"DM Sans", system-ui, sans-serif';
const MONO = '"DM Mono", "JetBrains Mono", monospace';
const EASE = [0.16, 1, 0.3, 1] as const;

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        zIndex: 9999,
        background: "transparent",
      }}
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0%",
          height: "100%",
          background: `linear-gradient(90deg, ${T.blue}, #3EBE86)`,
        }}
      />
    </Box>
  );
}

interface BlogPostForPage {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImage: string | null;
  category: { id: string; name: string; slug: string } | null;
  tags: string[];
  readingTime: number;
  publishedAt: string | null;
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
  author: {
    id: string;
    name: string;
    bio: string | null;
    avatarUrl: string | null;
  } | null;
}

interface Props {
  post: BlogPostForPage;
}

export function BlogPostClient({ post }: Props) {
  const contentRef = useReveal(post?.slug);
  const card = useSeen<HTMLDivElement>();
  if (!post) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: T.bgPage,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: "1.25rem",
              color: T.inkMuted,
              mb: 2,
            }}
          >
            Article not found.
          </Typography>
          <Box
            component={Link}
            href="/blog"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              fontFamily: SANS,
              fontSize: "0.875rem",
              color: T.blue,
              textDecoration: "none",
              border: `1px solid rgba(47,158,110,0.2)`,
              borderRadius: "8px",
              px: 2,
              py: 1,
              background: T.bluePale,
            }}
          >
            <BackIcon sx={{ fontSize: "0.85rem" }} />
            Back to Blog
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", background: T.bgPage, fontFamily: SANS }}>
      <ReadingProgress />

      {/* ── Nav bar ────────────────────────────────────────────── */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          px: { xs: 3, md: 6 },
          py: 1.75,
          background: "rgba(249,250,251,0.88)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        <Box
          component={Link}
          href="/blog"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            fontFamily: SANS,
            fontSize: "0.8125rem",
            fontWeight: 500,
            color: T.inkFaint,
            textDecoration: "none",
            transition: "color 0.15s",
            "&:hover": { color: T.blue },
          }}
        >
          <BackIcon sx={{ fontSize: "0.875rem" }} />
          Blog
        </Box>

        {post.category?.name && (
          <>
            <Box
              sx={{
                mx: 1.25,
                width: 3,
                height: 3,
                borderRadius: "50%",
                background: T.inkFaint,
                flexShrink: 0,
              }}
            />
            <Typography
              sx={{
                fontFamily: SANS,
                fontSize: "0.8125rem",
                color: T.inkFaint,
                textOverflow: "ellipsis",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
            >
              {post.category.name}
            </Typography>
          </>
        )}
      </Box>

      {/* ── Article ────────────────────────────────────────────── */}
      <Box sx={{ pt: { xs: "56px", md: "60px" } }}>
        {/* Cover image is used on blog cards and link previews, not at the top of the article */}

        {/* Article header */}
        <Container maxWidth="sm" sx={{ pt: { xs: 5, md: 7 } }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {post.category?.name && (
              <Typography
                sx={{
                  fontFamily: SANS,
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  color: T.blue,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  mb: 2,
                }}
              >
                {post.category.name}
              </Typography>
            )}

            <Typography
              component="h1"
              sx={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: { xs: "1.875rem", sm: "2.5rem", md: "3rem" },
                color: T.ink,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                mb: 2.5,
              }}
            >
              {post.title}
            </Typography>

            {post.excerpt && (
              <Typography
                sx={{
                  fontFamily: SANS,
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  color: T.inkMuted,
                  lineHeight: 1.75,
                  mb: 3,
                }}
              >
                {post.excerpt}
              </Typography>
            )}

            {/* Meta row */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                pb: 4,
                borderBottom: `1px solid ${T.border}`,
              }}
            >
              {/* Author */}
              {post.author && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  {post.author.avatarUrl ? (
                    <Box
                      component="img"
                      src={post.author.avatarUrl}
                      alt={post.author.name}
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: `1px solid ${T.border}`,
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: T.bluePale,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `1px solid rgba(47,158,110,0.15)`,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: SANS,
                          fontSize: "0.6875rem",
                          fontWeight: 700,
                          color: T.blue,
                        }}
                      >
                        {post.author.name.charAt(0).toUpperCase()}
                      </Typography>
                    </Box>
                  )}
                  <Typography
                    sx={{
                      fontFamily: SANS,
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: T.ink,
                    }}
                  >
                    {post.author.name}
                  </Typography>
                </Box>
              )}

              {/* Divider dot */}
              {post.author && post.readingTime > 0 && (
                <Box
                  sx={{
                    width: 3,
                    height: 3,
                    borderRadius: "50%",
                    background: T.inkFaint,
                  }}
                />
              )}

              {/* Reading time */}
              {post.readingTime > 0 && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <TimeIcon sx={{ fontSize: "0.75rem", color: T.inkFaint }} />
                  <Typography
                    sx={{
                      fontFamily: SANS,
                      fontSize: "0.8125rem",
                      color: T.inkFaint,
                    }}
                  >
                    {post.readingTime} min read
                  </Typography>
                </Box>
              )}

              {/* Tags */}
              {post.tags.length > 0 && (
                <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap" }}>
                  {post.tags.slice(0, 3).map((tag) => (
                    <Box
                      key={tag}
                      sx={{
                        px: 1.25,
                        py: 0.25,
                        borderRadius: "100px",
                        background: T.blueDim,
                        border: "1px solid rgba(47,158,110,0.12)",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: SANS,
                          fontSize: "0.625rem",
                          fontWeight: 600,
                          color: T.blue,
                          textTransform: "lowercase",
                        }}
                      >
                        {tag}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </motion.div>
        </Container>

        {/* Article body */}
        <Container maxWidth="sm" sx={{ py: { xs: 5, md: 7 } }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          >
            <Box
              sx={{
                "& p": {
                  fontFamily: SANS,
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  lineHeight: 1.85,
                  color: T.inkMid,
                  mb: "1.5em",
                },
                "& h1, & h2, & h3, & h4": {
                  fontFamily: SANS,
                  fontWeight: 700,
                  color: T.ink,
                  lineHeight: 1.2,
                },
                "& h1": { fontSize: "2rem", mt: "2.5em", mb: "0.75em" },
                "& h2": { fontSize: "1.6rem", mt: "2.25em", mb: "0.65em", position: "relative" },
                "& h2::before": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  top: "-14px",
                  height: "3px",
                  width: 0,
                  borderRadius: "2px",
                  background: "#3EBE86",
                  transition: "width .7s cubic-bezier(.2,.8,.2,1) .15s",
                },
                "& h2.in::before": { width: "36px" },
                "& .rv": { opacity: 0, transform: "translateY(16px)", transition: "opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1)" },
                "& .rv.in": { opacity: 1, transform: "none" },
                "& h3": { fontSize: "1.25rem", mt: "2em", mb: "0.5em" },
                "& h4": { fontSize: "1rem", mt: "1.75em", mb: "0.4em" },
                "& ul, & ol": { pl: "1.5em", mb: "1.5em" },
                "& li": {
                  fontFamily: SANS,
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  lineHeight: 1.8,
                  color: T.inkMid,
                  mb: "0.5em",
                },
                "& li::marker": { color: T.blue },
                "& blockquote": {
                  borderLeft: `3px solid ${T.blue}`,
                  pl: "1.5rem",
                  py: "0.5rem",
                  my: "2em",
                  background: T.blueDim,
                  borderRadius: "0 10px 10px 0",
                },
                "& code": {
                  fontFamily: MONO,
                  background: "#F3F4F6",
                  border: `1px solid ${T.border}`,
                  borderRadius: "4px",
                  px: "0.4em",
                  py: "0.15em",
                  color: "#1D4ED8",
                  fontSize: "0.875em",
                },
                "& pre": {
                  fontFamily: MONO,
                  background: "#F8F9FA",
                  border: `1px solid ${T.border}`,
                  borderRadius: "12px",
                  p: "1.25rem",
                  overflowX: "auto",
                  mb: "1.75em",
                  fontSize: "0.875rem",
                },
                "& pre code": {
                  background: "none",
                  border: "none",
                  p: 0,
                  borderRadius: 0,
                },
                "& img": {
                  width: "100%",
                  borderRadius: "12px",
                  border: `1px solid ${T.border}`,
                  my: "2em",
                  display: "block",
                },
                "& a": {
                  color: T.blue,
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                },
                "& hr": {
                  border: "none",
                  borderTop: `1px solid ${T.border}`,
                  my: "3em",
                },
                "& strong": { color: T.ink, fontWeight: 700 },
                "& table": {
                  width: "100%",
                  borderCollapse: "collapse",
                  mb: "1.75em",
                  fontSize: "0.9375rem",
                },
                "& th": {
                  fontFamily: SANS,
                  fontWeight: 700,
                  color: T.ink,
                  textAlign: "left",
                  borderBottom: `2px solid ${T.border}`,
                  py: "10px",
                  px: "12px",
                  background: T.bgPage,
                },
                "& td": {
                  fontFamily: SANS,
                  textAlign: "left",
                  borderBottom: `1px solid ${T.border}`,
                  py: "10px",
                  px: "12px",
                  color: T.inkMid,
                },
              }}
              ref={contentRef}
              dangerouslySetInnerHTML={{ __html: post.content || "" }}
            />
          </motion.div>

          {/* ── Next step ─────────────────────────────────────── */}
          {(() => {
            const calc =
              post.slug === "break-even-roas"
                ? { href: "/calculators/break-even-roas", label: "Try the ROAS calculator" }
                : post.slug === "profit-per-order"
                  ? { href: "/calculators/margins", label: "Try the profit calculator" }
                  : { href: "/calculators", label: "Try a free calculator" };
            return (
              <Box ref={card.ref} sx={{ mt: 8, position: "relative", overflow: "hidden", borderRadius: "20px", background: "#1b2b42", color: "#fff", p: { xs: 3.5, md: 5 }, pb: { xs: 9, md: 10 } }}>
                <Box component="svg" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true" sx={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: 90, pointerEvents: "none" }}>
                  {card.seen && (
                    <Box
                      component="path"
                      d="M0 105 C 90 104, 150 96, 210 86 S 350 72, 430 50 S 540 22, 600 14"
                      fill="none"
                      stroke="#3EBE86"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray="1"
                      sx={{ animation: `${drawLine} 1.8s cubic-bezier(.4,0,.2,1) .2s both` }}
                    />
                  )}
                </Box>
                <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: "#3EBE86", mb: 1.5 }}>NEXT STEP</Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: { xs: 22, md: 26 }, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
                  See these numbers for your own brand.
                </Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 15.5, color: "rgba(255,255,255,0.75)", mt: 1.25, lineHeight: 1.6 }}>
                  Run a quick check now, or book a free call and we&apos;ll set up a daily P&amp;L that tracks it for you.
                </Typography>
                <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 3 }}>
                  <Box component={Link} href={calc.href} sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, textDecoration: "none", borderRadius: "10px", px: 3, py: 1.25, background: "#fff", color: "#1b2b42", "&:hover": { background: "#e8eef5" } }}>
                    {calc.label} →
                  </Box>
                  <Box component={Link} href="/book-consultation" sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, textDecoration: "none", borderRadius: "10px", px: 3, py: 1.25, color: "#fff", border: "1px solid rgba(255,255,255,0.3)", "&:hover": { borderColor: "#fff" } }}>
                    Book a Free Call
                  </Box>
                </Box>
              </Box>
            );
          })()}

          {/* ── Related ───────────────────────────────────────── */}
          {LOCAL_POSTS.filter((p) => p.slug !== post.slug).length > 0 && (
            <Box sx={{ mt: 6 }}>
              <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: T.blue, mb: 2 }}>KEEP READING</Typography>
              {LOCAL_POSTS.filter((p) => p.slug !== post.slug)
                .slice(0, 2)
                .map((p) => (
                  <Box
                    key={p.slug}
                    component={Link}
                    href={`/blog/${p.slug}`}
                    sx={{
                      display: "block",
                      textDecoration: "none",
                      border: `1px solid ${T.border}`,
                      borderRadius: "16px",
                      p: 3,
                      mb: 1.5,
                      transition: "all .25s ease",
                      "&:hover": { borderColor: T.blue, transform: "translateY(-2px)" },
                    }}
                  >
                    <Typography sx={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: T.ink, letterSpacing: "-0.01em" }}>{p.title}</Typography>
                    {p.excerpt && <Typography sx={{ fontFamily: SANS, fontSize: 14.5, color: T.inkMuted, mt: 0.75, lineHeight: 1.55 }}>{p.excerpt}</Typography>}
                    <Typography sx={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: T.blue, mt: 1.5 }}>Read article →</Typography>
                  </Box>
                ))}
            </Box>
          )}

          {/* ── Article footer ─────────────────────────────────── */}
          <Box
            sx={{
              mt: 8,
              pt: 4,
              borderTop: `1px solid ${T.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            {post.category?.name && (
              <Box
                sx={{
                  px: "14px",
                  py: "6px",
                  borderRadius: "100px",
                  background: T.blueDim,
                  border: `1px solid rgba(47,158,110,0.18)`,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: SANS,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: T.blue,
                  }}
                >
                  {post.category.name}
                </Typography>
              </Box>
            )}

            <Box
              component={Link}
              href="/blog"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.625,
                fontFamily: SANS,
                fontSize: "0.8125rem",
                fontWeight: 500,
                color: T.inkFaint,
                textDecoration: "none",
                transition: "color 0.15s",
                "&:hover": { color: T.blue },
              }}
            >
              <BackIcon sx={{ fontSize: "0.8rem" }} />
              Back to Blog
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
