export async function POST(request: Request) {
    const { resume, job } = await request.json();

    const prompt = `You are a resume coach. Here is a resume and a job description.
Rewrite the three weakest resume bullet points to fit this job, and list the missing skills. Keep it short.
Never invent experience. Only rewrite what the resume already says, and put anything else under missing skills.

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
            }),
        }
    );

    const data = await res.json();
    console.log(JSON.stringify(data));
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "Something went wrong";
    return Response.json({ text });
}