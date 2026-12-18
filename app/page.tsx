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
      <h1 className="text-3xl font-bold mb-4">Resume Checker</h1>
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
        <div className="mt-4">
          <p className="text-xl font-bold">Match score: {result.score}%</p>
          <p>Missing keywords: {result.missing.join(", ")}</p>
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