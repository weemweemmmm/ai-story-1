export const maxDuration = 60;

export async function POST(req) {
  if (process.env.APP_PASSWORD && req.headers.get("x-pass") !== process.env.APP_PASSWORD)
    return Response.json({ error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
  const { text } = await req.json();
  const r = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4o-mini-tts",
      voice: "nova",
      input: text,
      instructions: "พูดภาษาไทยด้วยน้ำเสียงเล่าเรื่องน่าติดตาม จังหวะกระชับ",
      response_format: "mp3",
    }),
  });
  if (!r.ok) return Response.json({ error: "สร้างเสียงไม่สำเร็จ (" + r.status + ")" }, { status: 500 });
  return new Response(await r.arrayBuffer(), { headers: { "Content-Type": "audio/mpeg" } });
}
