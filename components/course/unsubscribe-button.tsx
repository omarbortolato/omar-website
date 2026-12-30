"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function UnsubscribeButton({ email, token }: { email: string; token: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    email && token ? "idle" : "error"
  );

  async function confirm() {
    setStatus("loading");
    try {
      const res = await fetch(
        `/api/unsubscribe?e=${encodeURIComponent(email)}&t=${encodeURIComponent(token)}`,
        { method: "POST" }
      );
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className="mt-8 rounded-xl border border-green-200 bg-green-50 p-5 text-gray-700">
        Fatto, {email} non è più in lista. Buona strada.
      </p>
    );
  }
  if (status === "error") {
    return (
      <p role="alert" className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-5 text-gray-700">
        Il link non ha funzionato. Scrivimi a{" "}
        <a className="font-medium text-primary-800 underline" href="mailto:omarbortolato@gmail.com?subject=Cancellami%20dalla%20lista">
          omarbortolato@gmail.com
        </a>{" "}
        e ti cancello io.
      </p>
    );
  }
  return (
    <Button onClick={confirm} disabled={status === "loading"} size="lg" className="mt-8">
      {status === "loading" ? "Un attimo..." : "Sì, cancellami"}
    </Button>
  );
}
