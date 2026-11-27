import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const validTypes: EmailOtpType[] = ["signup", "invite", "magiclink", "recovery", "email_change", "email"];

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type") as EmailOtpType | null;
  const supabase = await createSupabaseServerClient();
  if (supabase && tokenHash && type && validTypes.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (!error) return NextResponse.redirect(new URL(type === "recovery" ? "/auth/nueva-contrasena" : "/catalogo", request.url));
  }
  return NextResponse.redirect(new URL("/auth/iniciar-sesion?error=El%20enlace%20no%20es%20válido%20o%20ha%20caducado.%20Solicita%20uno%20nuevo.", request.url));
}
