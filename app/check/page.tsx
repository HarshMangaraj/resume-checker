"use client";
import { useState } from "react";
import Link from "next/link";
import Sky from "../Sky";
import PremiumLock from "./PremiumLock";

type Result = { score: number; missing: string[] };
type Report = {
  quickTake: string;
  strengths: string[];
  gaps: { skill: string; why: string }[];
  sampleBullet: { before: string; after: string };
};

export default function Check() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [reportError, setReportError] = useState("");
  const [loading, setLoading] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fileError, setFileError] = useState("");

  const empty = !resume.trim() || !job.trim();

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFileError("");
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/extract", { method: "POST", body: form });
      const data = await res.json();
      if (data.error) {
        setFileError(data.error);
      } else {
        setResume(data.text);
      }
    } catch {
      setFileError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  async function checkResume() {
    setLoading(true);
    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, job }),
      });
      setResult(await res.json());
    } finally {
      setLoading(false);
    }
  }

  async function getReview() {
    setReviewing(true);
    setReport(null);
    setReportError("");
    try {
      const res = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, job }),
      });
      const data = await res.json();
      if (data.error) {
        setReportError(data.error);
      } else {
        setReport(data);
      }
    } catch {
      setReportError("Something went wrong. Please try again.");
    } finally {
      setReviewing(false);
    }
  }

  return (
    <Sky className="min-h-screen">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 text-white">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          ResumeFit
        </Link>
        <span className="text-sm opacity-80">Free for freshers</span>
      </nav>

      <div className="mx-auto max-w-5xl px-6 pb-48 pt-6">
        <h1 className="text-center font-serif text-4xl tracking-tight text-white md:text-6xl">
          Check your resume
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-center text-white/85">
          Upload or paste your resume, add the job description, and get your review.
        </p>

        <div className="mt-10 rounded-[28px] border border-white/70 bg-white/60 p-5 text-slate-900 shadow-[0_30px_80px_rgba(8,60,140,0.25)] backdrop-blur-2xl md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 flex cursor-pointer items-center justify-center rounded-2xl border border-dashed border-[#0a6cff]/50 bg-white/60 px-4 py-3 text-sm text-[#0a6cff] hover:bg-white">
                {uploading ? "Reading your PDF..." : "Upload your resume (PDF)"}
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFile}
                  className="hidden"
                />
              </label>
              {fileError && <p className="mb-2 text-sm text-red-600">{fileError}</p>}
              <textarea
                className="h-56 w-full resize-none overflow-y-auto rounded-2xl border border-white bg-white/80 p-4 outline-none focus:ring-2 focus:ring-[#0a6cff]"
                placeholder="Or paste your resume here"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
              />
            </div>
            <textarea
              className="h-72 w-full resize-none overflow-y-auto rounded-2xl border border-white bg-white/80 p-4 outline-none focus:ring-2 focus:ring-[#0a6cff]"
              placeholder="Paste the job description here"
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={checkResume}
              disabled={loading || empty}
              className="rounded-full bg-[#0a6cff] px-7 py-3 font-semibold text-white transition hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? "Checking..." : "Check my resume"}
            </button>
            <button
              onClick={getReview}
              disabled={reviewing || empty}
              className="rounded-full border border-[#0a6cff] bg-white px-7 py-3 font-semibold text-[#0a6cff] transition hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100"
            >
              {reviewing ? "Reviewing..." : "Get my detailed review"}
            </button>
          </div>

          {result && (
            <div className="mt-6 rounded-2xl border border-white bg-white/80 p-5">
              <p className="text-xs tracking-[0.16em] text-slate-500">MATCH SCORE</p>
              <p className="font-serif text-6xl text-[#0a6cff]">{result.score}%</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#0a6cff]"
                  style={{ width: result.score + "%" }}
                />
              </div>
              <p className="mt-4 text-sm text-slate-500">Missing keywords</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {result.missing.map((w) => (
                  <span
                    key={w}
                    className="rounded-full border border-sky-100 bg-white px-3 py-1 text-sm"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          )}

          {reportError && <p className="mt-4 text-sm text-red-600">{reportError}</p>}

          {report && (
            <div className="mt-6 space-y-5 rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-[#e7f3ff] p-5">
              <p className="text-xs tracking-[0.16em] text-[#4d8dff]">YOUR REVIEW</p>
              <p className="leading-relaxed text-slate-800">{report.quickTake}</p>

              <div>
                <p className="font-semibold">Already working for you</p>
                <ul className="mt-2 space-y-1 text-slate-700">
                  {(report.strengths ?? []).map((s) => (
                    <li key={s}>✓ {s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold">Gaps to close</p>
                <div className="mt-2 space-y-3">
                  {(report.gaps ?? []).map((g) => (
                    <div key={g.skill} className="rounded-xl border border-white bg-white/80 p-3">
                      <p className="font-medium text-[#0a6cff]">{g.skill}</p>
                      <p className="text-sm text-slate-600">{g.why}</p>
                    </div>
                  ))}
                </div>
              </div>

              {report.sampleBullet && (
                <div>
                  <p className="font-semibold">A sample rewrite</p>
                  <p className="mt-2 text-sm text-slate-500">Before</p>
                  <p className="text-slate-700">{report.sampleBullet.before}</p>
                  <p className="mt-2 text-sm text-[#4d8dff]">After</p>
                  <p className="text-slate-900">{report.sampleBullet.after}</p>
                </div>
              )}
              <PremiumLock />
            </div>
          )}
        </div>
      </div>
    </Sky>
  );
}