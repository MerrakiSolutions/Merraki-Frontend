import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use the Merraki Solutions website and services.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
