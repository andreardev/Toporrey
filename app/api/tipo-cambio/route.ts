import { NextResponse } from "next/server";

const ONE_HOUR_IN_SECONDS = 60 * 60;
const FALLBACK_RATE = 18.0; // valor aproximado de respaldo

export const revalidate = ONE_HOUR_IN_SECONDS;

export async function GET() {
  try {
    const res = await fetch(
      "https://api.exchangerate.host/latest?base=USD&symbols=MXN",
      {
        // Permite a Next.js cachear y revalidar automáticamente
        next: { revalidate: ONE_HOUR_IN_SECONDS },
      }
    );

    if (!res.ok) {
      throw new Error("Respuesta no OK del proveedor");
    }

    const data = (await res.json()) as {
      rates?: { MXN?: number };
      date?: string;
    };

    const rateUsdToMxn = data.rates?.MXN;

    if (!rateUsdToMxn) {
      throw new Error("Estructura de respuesta inesperada");
    }

    return NextResponse.json({
      base: "USD",
      target: "MXN",
      rateUsdToMxn,
      updatedAt: data.date,
      fallback: false,
    });
  } catch (error) {
    // Si algo falla, devolvemos un tipo de cambio aproximado para no romper el UI
    return NextResponse.json({
      base: "USD",
      target: "MXN",
      rateUsdToMxn: FALLBACK_RATE,
      updatedAt: null,
      fallback: true,
    });
  }
}

