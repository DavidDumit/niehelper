import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";

export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "Server is missing ANTHROPIC_API_KEY env variable." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { messages, system } = body || {};
  if (!Array.isArray(messages)) {
    return Response.json({ error: "messages must be an array." }, { status: 400 });
  }

  // Trim any messages over a sensible cap so a runaway client cannot blow the budget.
  const trimmed = messages.slice(-30);

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: typeof system === "string" ? system : undefined,
      messages: trimmed,
    });
    const reply = (response.content || [])
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("\n")
      .trim();
    return Response.json({ reply });
  } catch (err) {
    console.error("Anthropic API error:", err);
    return Response.json(
      { error: "Upstream model call failed." },
      { status: 502 }
    );
  }
}
