import type { Metadata } from "next";
import HomePageClient from "./components/HomePageClient";

export const metadata: Metadata = {
  title: "Host on PDL",
  description: "",
  keywords: "",
};

export default function HomePage() {
  return <HomePageClient />;
}