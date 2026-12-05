import type { Metadata } from "next";
import { TryExperience } from "@/components/try-experience";

export const metadata: Metadata = {
  title: "Find products",
  description:
    "Describe a product in your own words. Artha finds well-reviewed listings you can open — no account needed.",
  alternates: { canonical: "/try" },
};

export default function TryPage() {
  return <TryExperience />;
}
