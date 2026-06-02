import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plan Your Trip — Safar AI",
  description: "Chat with Safar AI to plan your perfect trip with itineraries, budgets, flights and hotels.",
};

export default function PlanLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
