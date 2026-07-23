import { createServerSupabaseClient } from "@/lib/supabase";
import { env, hasEnvConfigFile } from "@/lib/env";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();
    const { data: katos, error } = await supabase
      .from("katos")
      .select("id, kato_name, is_open")
      .limit(1);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          mode: "supabase-api",
          projectRef: env.supabaseUrl,
          usesEnvConfigFile: hasEnvConfigFile(),
          hasServiceRoleKey: Boolean(env.supabaseServiceRoleKey),
          error: error.message,
        },
        { status: 500 },
      );
    }

    const sample = katos?.[0];

    return NextResponse.json({
      ok: true,
      mode: "supabase-api",
      projectRef: env.supabaseUrl,
      usesEnvConfigFile: hasEnvConfigFile(),
      hasServiceRoleKey: Boolean(env.supabaseServiceRoleKey),
      hasIsOpen: sample ? "is_open" in sample : false,
      hasKatos: Boolean(sample),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        projectRef: env.supabaseUrl,
        usesEnvConfigFile: hasEnvConfigFile(),
        hasServiceRoleKey: Boolean(env.supabaseServiceRoleKey),
        error: error.message || "Database check failed",
      },
      { status: 500 },
    );
  }
}
