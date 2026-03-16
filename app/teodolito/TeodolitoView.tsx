"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function TeodolitoView() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [permission, setPermission] = useState<"idle" | "asked" | "granted" | "denied">("idle");

  const [alpha, setAlpha] = useState<number | null>(null);
  const [beta, setBeta] = useState<number | null>(null);
  const [gamma, setGamma] = useState<number | null>(null);

  const [angleA, setAngleA] = useState<number | null>(null);
  const [angleB, setAngleB] = useState<number | null>(null);

  const startCamera = useCallback(async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = mediaStream;
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (e) {
      setError(
        "No se pudo acceder a la cámara. Revisa los permisos del navegador."
      );
    }
  }, []);

  const requestOrientation = useCallback(async () => {
    if (typeof DeviceOrientationEvent !== "undefined" && "requestPermission" in DeviceOrientationEvent) {
      try {
        const result = await (DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> }).requestPermission();
        if (result === "granted") {
          setPermission("granted");
          return true;
        }
        setPermission("denied");
        return false;
      } catch {
        setPermission("denied");
        return false;
      }
    }
    setPermission("granted");
    return true;
  }, []);

  useEffect(() => {
    if (permission !== "granted") return;

    const handler = (e: DeviceOrientationEvent) => {
      if (e.alpha != null) setAlpha(e.alpha);
      if (e.beta != null) setBeta(e.beta);
      if (e.gamma != null) setGamma(e.gamma);
    };

    window.addEventListener("deviceorientation", handler);
    return () => window.removeEventListener("deviceorientation", handler);
  }, [permission]);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [startCamera]);

  const handleFixA = () => {
    if (alpha != null) setAngleA(alpha);
  };
  const handleFixB = () => {
    if (alpha != null) setAngleB(alpha);
  };
  const handleReset = () => {
    setAngleA(null);
    setAngleB(null);
  };

  const diff =
    angleA != null && angleB != null
      ? Math.abs(angleB - angleA) <= 180
        ? Math.abs(angleB - angleA)
        : 360 - Math.abs(angleB - angleA)
      : null;

  const inclination = beta != null && gamma != null
    ? Math.sqrt(beta * beta + gamma * gamma).toFixed(1)
    : null;

  return (
    <div className="flex flex-col items-center px-2 py-4">
      <h1 className="mb-2 text-center text-xl font-semibold text-white">
        📡 Teodolito digital
      </h1>
      <p className="mb-4 text-center text-sm text-slate-400">
        Cámara en vivo + retícula · Grados · Inclinación · Medición de ángulos
      </p>

      {error && (
        <div className="mb-4 rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-2 text-sm text-red-200">
          {error}
        </div>
      )}

      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border-2 border-white/20 bg-black shadow-xl">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="aspect-[4/3] w-full object-cover"
        />
        {/* Retícula (crosshair) */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden
        >
          <div className="h-full w-full">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-cyan-400/80" />
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-cyan-400/80" />
            <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-400 bg-cyan-400/20" />
          </div>
        </div>
      </div>

      {/* Permiso de orientación (iOS) */}
      {permission === "idle" && (
        <button
          type="button"
          onClick={async () => {
            setPermission("asked");
            await requestOrientation();
          }}
          className="mt-4 w-full max-w-sm rounded-xl px-4 py-3 text-sm font-semibold text-white"
          style={{ backgroundColor: "#C00021" }}
        >
          Activar sensores (grados e inclinación)
        </button>
      )}
      {permission === "denied" && (
        <p className="mt-4 text-center text-sm text-amber-300">
          Los sensores están bloqueados. Actívalos en Ajustes del navegador.
        </p>
      )}

      {/* Lecturas */}
      <div className="mt-4 grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-slate-800/80 px-3 py-2 text-center">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            Grados
          </p>
          <p className="text-lg font-bold text-cyan-300 tabular-nums">
            {alpha != null ? alpha.toFixed(1) : "—"}°
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-800/80 px-3 py-2 text-center">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            Inclinación
          </p>
          <p className="text-lg font-bold text-cyan-300 tabular-nums">
            {inclination ?? "—"}°
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-800/80 px-3 py-2 text-center">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            β (vertical)
          </p>
          <p className="text-lg font-bold text-slate-200 tabular-nums">
            {beta != null ? beta.toFixed(1) : "—"}°
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-800/80 px-3 py-2 text-center">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            γ (lateral)
          </p>
          <p className="text-lg font-bold text-slate-200 tabular-nums">
            {gamma != null ? gamma.toFixed(1) : "—"}°
          </p>
        </div>
      </div>

      {/* Medición de ángulos */}
      <div className="mt-6 w-full max-w-lg rounded-xl border border-white/10 bg-slate-800/50 p-4">
        <p className="mb-3 text-center text-sm font-medium text-slate-300">
          Medición de ángulos
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleFixA}
            className="rounded-lg px-4 py-2 text-sm font-medium text-white"
            style={{
              backgroundColor: angleA != null ? "#C00021" : "rgba(255,255,255,0.15)",
            }}
          >
            Fijar A {angleA != null && `(${angleA.toFixed(1)}°)`}
          </button>
          <button
            type="button"
            onClick={handleFixB}
            className="rounded-lg px-4 py-2 text-sm font-medium text-white"
            style={{
              backgroundColor: angleB != null ? "#C00021" : "rgba(255,255,255,0.15)",
            }}
          >
            Fijar B {angleB != null && `(${angleB.toFixed(1)}°)`}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-slate-300"
          >
            Reiniciar
          </button>
        </div>
        {diff != null && (
          <p className="mt-3 text-center text-2xl font-bold text-cyan-300">
            Ángulo entre A y B: {diff.toFixed(1)}°
          </p>
        )}
      </div>
    </div>
  );
}
