"use client";
import { useState } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<any>(null);
  const [improved, setImproved] = useState("");
  const [loading, setLoading] = useState(false);

  async function improveResume() {
    setImproved("Working on it...");
    const res = await fetch("/api/improve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resume, job }),
    });
    const data = await res.json();
    setImproved(data.text);
  }

  async function checkResume() {
    setLoading(true);
    const res = await fetch("/api/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resume, job }),
    });
    setResult(await res.json());
    setLoading(false);
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="font-serif text-4xl font-bold mb-2">Match your resume to any job in 30 seconds</h1>
      <p className="mb-6 opacity-70">Paste your resume and the job description. Get your score and the fixes.</p>
      <textarea
        className="w-full border p-2 mb-4 h-40"
        placeholder="Paste your resume here"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />
      <textarea
        className="w-full border p-2 mb-4 h-40"
        placeholder="Paste the job description here"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
      <button onClick={checkResume} className="bg-black text-white px-4 py-2" disabled={loading}>{loading ? "Checking..." : "Check my resume"}</button>

      {result && (
        <div className="mt-6 bg-white rounded-xl p-5 border border-[#1f3d2b]/20">
          <p className="text-sm opacity-70">Match score</p>
          <p className="font-serif text-5xl font-bold">{result.score}%</p>
          <p className="mt-4 text-sm opacity-70">Missing keywords</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {result.missing.map((w: string) => (
              <span key={w} className="bg-[#f5f0e6] px-3 py-1 rounded-full text-sm">
                {w}
              </span>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={improveResume}
        className="bg-green-600 text-white px-4 py-2 mt-4">Improve with AI
      </button>
      <pre className="mt-4 whitespace-pre-wrap">{improved}</pre>


    </main>
  );
}