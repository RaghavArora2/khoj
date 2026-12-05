"use client";

import { Suspense } from "react";
import { MagicAuth } from "@/components/magic-auth";

export default function SignupPage() {
  return (
    <Suspense>
      <MagicAuth
        kicker="Console"
        title="Create an account"
        hint="50 free credits on first sign-in. We email a link — no password to remember."
        otherHref="/login"
        otherLabel="Already have an account? Log in"
      />
    </Suspense>
  );
}
