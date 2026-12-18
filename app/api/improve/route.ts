export async function POST(request: Request) {
    const { resume, job } = await request.json();
  
    const prompt = `You are a friendly, honest career coach helping a fresher in India apply for a job.
  Never invent experience. Only use what the resume already says.
  Write in plain, warm language with no markdown symbols.
  
  Return JSON with exactly these keys:
  {
    "quickTake": "two warm sentences on how well this resume fits the job",
    "strengths": ["three things the resume already does well for this job"],
    "gaps": [
      { "skill": "a skill or keyword the job wants that the resume lacks", "why": "one sentence on why it matters for this job and how to show it honestly" }
    ],
    "sampleBullet": { "before": "one weak bullet copied from the resume", "after": "an honest, stronger version of it" }
  }
  Give 3 to 5 gaps.
  
  RESUME:
  ${resume}
  
  JOB:
  ${job}`;
  
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY as string,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      }
    );
  
    const data = await res.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
  
    try {
      return Response.json(JSON.parse(raw));
    } catch {
      return Response.json(
        { error: "The AI had a hiccup. Please try again." },
        { status: 502 }
      );
    }
  }