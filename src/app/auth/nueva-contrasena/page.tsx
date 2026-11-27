import type { Metadata } from "next";
import AuthPanel from "@/components/AuthPanel";

export const metadata: Metadata = { title: "Nueva contraseña · Katauro" };
export default function NewPasswordPage() { return <AuthPanel mode="new-password" />; }
