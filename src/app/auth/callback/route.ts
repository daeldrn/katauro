import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function safeNext(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/catalogo";
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = safeNext(request.nextUrl.searchParams.get("next"));
  const supabase = await createSupabaseServerClient();
  if (!supabase || !code) {
    return NextResponse.redirect(new URL(`/auth/iniciar-sesion?error=${encodeURIComponent("No se pudo validar el enlace. Solicita uno nuevo e inténtalo otra vez.")}`, request.url));
  }
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL(`/auth/iniciar-sesion?error=${encodeURIComponent("El enlace expiró o ya fue utilizado. Solicita uno nuevo.")}`, request.url));
  }
  return NextResponse.redirect(new URL(next, request.url));
}
