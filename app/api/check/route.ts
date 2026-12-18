export async function POST(request: Request) {
    const { resume, job } = await request.json();
  
    const jobWords = job
      .toLowerCase()
      .split(/\W+/)
      .filter((w: string) => w.length > 3);
    const resumeText = resume.toLowerCase();
  
    const unique = [...new Set<string>(jobWords)];
    const missing = unique.filter((w) => !resumeText.includes(w));
    const score = Math.round(
      ((unique.length - missing.length) / unique.length) * 100
    );
  
    return Response.json({ score, missing: missing.slice(0, 10) });
  }