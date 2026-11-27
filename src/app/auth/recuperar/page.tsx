import type { Metadata } from "next";
import AuthPanel from "@/components/AuthPanel";

export const metadata: Metadata = { title: "Recuperar contraseña · Katauro" };
export default function ForgotPasswordPage() { return <AuthPanel mode="forgot" />; }
