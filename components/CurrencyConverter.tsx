"use client";

import { useEffect, useState } from "react";

type Mode = "USD_TO_MXN" | "MXN_TO_USD";

export function CurrencyConverter() {
  const [rate, setRate] = useState<number | null>(null);
  const [amountUsd, setAmountUsd] = useState("");
  const [amountMxn, setAmountMxn] = useState("");
  const [mode, setMode] = useState<Mode>("USD_TO_MXN");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadRate() {
      try {
        setLoading(true);
        const res = await fetch("/api/tipo-cambio");
        const data = await res.json();

        if (res.ok && typeof data.rateUsdToMxn === "number") {
          setRate(data.rateUsdToMxn);
        } else {
          throw new Error("Respuesta inválida");
        }
      } catch (e) {
        setError("No se pudo cargar el tipo de cambio.");
      } finally {
        setLoading(false);
      }
    }

    loadRate();
  }, []);

  function handleUsdChange(value: string) {
    setMode("USD_TO_MXN");
    setAmountUsd(value);
    const num = parseFloat(value.replace(",", "."));
    if (!rate || isNaN(num)) {
      setAmountMxn("");
      return;
    }
    setAmountMxn((num * rate).toFixed(2));
  }

  function handleMxnChange(value: string) {
    setMode("MXN_TO_USD");
    setAmountMxn(value);
    const num = parseFloat(value.replace(",", "."));
    if (!rate || isNaN(num)) {
      setAmountUsd("");
      return;
    }
    setAmountUsd((num / rate).toFixed(2));
  }

  if (loading) {
    return (
      <p className="text-xs text-slate-400">
        Cargando tipo de cambio USD ⇄ MXN...
      </p>
    );
  }

  if (error || !rate) {
    return (
      <p className="text-xs text-red-400">
        {error ?? "Error al obtener el tipo de cambio."}
      </p>
    );
  }

  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-slate-900/80 p-4 text-sm">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-slate-400">
          Tipo de cambio del día:
          <span className="ml-1 font-semibold text-brand-neon">
            1 USD ≈ {rate.toFixed(2)} MXN
          </span>
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-slate-300">USD</label>
          <input
            type="number"
            step="0.01"
            value={amountUsd}
            onChange={(e) => handleUsdChange(e.target.value)}
            className="w-full rounded-lg border border-slate-600 bg-slate-950/60 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-neon/40"
            placeholder="Ej. 100"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-300">MXN</label>
          <input
            type="number"
            step="0.01"
            value={amountMxn}
            onChange={(e) => handleMxnChange(e.target.value)}
            className="w-full rounded-lg border border-slate-600 bg-slate-950/60 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-neon/40"
            placeholder="Ej. 1800"
          />
        </div>
      </div>
      <p className="text-[11px] text-slate-500">
        Escribe en cualquiera de los campos y el otro se calculará
        automáticamente usando el tipo de cambio actual.
      </p>
    </div>
  );
}

