import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "hemant-wadhwa-portfolio",
    timestamp: new Date().toISOString(),
    integrations: {
      email: Boolean(process.env.RESEND_API_KEY),
      database: Boolean(
        process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
      ),
    },
  });
}
