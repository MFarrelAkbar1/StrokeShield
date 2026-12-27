import type { Metadata } from "next";
import { PatientApp } from "@/components/patient/PatientApp";

export const metadata: Metadata = { title: "StrokeShield — Aplikasi pasien" };

export default function PasienPage() {
  return <PatientApp />;
}
