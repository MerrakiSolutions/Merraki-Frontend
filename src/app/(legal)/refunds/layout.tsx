import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Merraki Solutions refund and cancellation policy.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
