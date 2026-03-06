"use client";

import { useState } from "react";
import { toast } from "sonner";

type InterestButtonProps = {
  slug: string;
};

export default function InterestButton({ slug }: InterestButtonProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const saveEvent = async () => {
    if (!slug) {
      setMessage("No se pudo guardar: slug faltante.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          eventType: "view_interest",
          timestamp: new Date().toISOString(),
        }),
      });

      const payload = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !payload.ok) {
        setMessage(payload.message ?? "Error al guardar el evento.");
        toast.error(payload.message ?? "Error al guardar el evento.");
        return;
      }

      setMessage(payload.message);
      toast.success(payload.message);
    } catch {
      setMessage("Error de red al guardar el evento.");
      toast.error("Error de red al guardar el evento.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={saveEvent}
        disabled={loading}
        className="rounded-md bg-[#f18db1] px-4 py-2 text-sm font-semibold text-white disabled:opacity-70"
      >
        {loading ? "Guardando..." : "Me interesa"}
      </button>
      {message ? <p className="mt-2 text-sm text-neutral-700">{message}</p> : null}
    </div>
  );
}
