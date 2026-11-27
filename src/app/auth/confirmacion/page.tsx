import type { Metadata } from "next";
import AuthNotice from "@/components/AuthNotice";

export const metadata: Metadata = { title: "Confirma tu cuenta · Katauro" };
export default function ConfirmationPage() { return <AuthNotice title="Confirma tu correo">Te enviamos un mensaje para verificar tu correo electrónico. Después de confirmarlo, tu cuenta quedará lista para usar.</AuthNotice>; }
