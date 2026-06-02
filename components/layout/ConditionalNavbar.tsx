"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

const HIDDEN_ROUTES = ["/plan", "/explore"];

export default function ConditionalNavbar() {
  const pathname = usePathname();
  if (HIDDEN_ROUTES.some((r) => pathname.startsWith(r))) return null;
  return <Navbar />;
}