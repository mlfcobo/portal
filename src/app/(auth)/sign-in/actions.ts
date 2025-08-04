"use server";

import { createClient } from "@/lib/supabase/server";
import { getBaseUrl } from "@/lib/utils";
import { redirect } from "next/navigation";

export async function signInWithGoogle() {
  const supabase = await createClient();

  const host = getBaseUrl();
  console.log({ host });
  const url = `${host}/auth/callback`;
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: url,
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });
  if (error) {
    redirect("/error");
  }
  console.log("Redirecting to:", data.url);
  redirect(data.url);
}
