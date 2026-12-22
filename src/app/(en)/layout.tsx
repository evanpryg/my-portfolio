import type { Viewport } from "next";
import { RootShell, siteMetadata } from "@/components/RootShell";
import "../globals.css";

export const metadata = siteMetadata("en");
export const viewport: Viewport = { themeColor: "#080b12" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
