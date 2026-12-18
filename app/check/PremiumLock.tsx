"use client";
import { useState } from "react";

const PRICE = 49;

export default function PremiumLock() {
  const [soon, setSoon] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-100 bg-white">
      <div className="select-none space-y-5 p-5 blur-sm" aria-hidden="true">
        <div className="space-y-2">
          <p className="font-semibold">Line-by-line breakdown</p>
          <div className="h-3 w-full rounded bg-slate-300"></div>
          <div className="h-3 w-5/6 rounded bg-slate-300"></div>
          <div className="h-3 w-4/6 rounded bg-slate-300"></div>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Tailored resume 1</p>
          <div className="h-3 w-full rounded bg-slate-300"></div>
          <div className="h-3 w-3/4 rounded bg-slate-300"></div>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Tailored resume 2</p>
          <div className="h-3 w-full rounded bg-slate-300"></div>
          <div className="h-3 w-2/3 rounded bg-slate-300"></div>
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/50 p-4 text-center">
        <p className="font-serif text-2xl">Get the full review</p>
        <p className="max-w-xs text-sm text-slate-600">
          A full line-by-line breakdown plus 2 resumes tailored to this job.
        </p>
        <button
          onClick={() => setSoon(true)}
          className="rounded-full bg-[#0a6cff] px-7 py-3 font-semibold text-white shadow-xl transition hover:scale-[1.03]"
        >
          Unlock for ₹{PRICE}
        </button>
        {soon && <p className="text-sm text-slate-700">Payments open very soon.</p>}
      </div>
    </div>
  );
}