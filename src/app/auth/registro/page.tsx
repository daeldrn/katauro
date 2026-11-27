import type { Metadata } from "next";
import AuthPanel from "@/components/AuthPanel";

export const metadata: Metadata = { title: "Crear cuenta · Katauro" };
export default function SignupPage() { return <AuthPanel mode="signup" />; }
