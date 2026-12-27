import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/Dashboard";

export const metadata: Metadata = { title: "StrokeShield — Clinician dashboard" };

export default function DokterPage() {
  return <Dashboard />;
}
