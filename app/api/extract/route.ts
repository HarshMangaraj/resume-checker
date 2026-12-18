import { extractText, getDocumentProxy } from "unpdf";

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return Response.json({ error: "No file received." }, { status: 400 });
  }
  if (file.type !== "application/pdf") {
    return Response.json({ error: "Please upload a PDF file." }, { status: 400 });
  }
  if (file.size > 4 * 1024 * 1024) {
    return Response.json({ error: "File is too big. Max 4 MB." }, { status: 400 });
  }

  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const pdf = await getDocumentProxy(bytes);
    const { text } = await extractText(pdf, { mergePages: true });

    if (!text.trim()) {
      return Response.json(
        { error: "This PDF looks like a scanned image. Please paste the text instead." },
        { status: 400 }
      );
    }
    return Response.json({ text });
  } catch {
    return Response.json({ error: "Couldn't read that PDF." }, { status: 400 });
  }
}