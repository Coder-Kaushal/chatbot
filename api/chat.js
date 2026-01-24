export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt } = req.body;

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-5-nano",
        input: prompt
      })
    });

    const data = await response.json();

    let reply = "No response";

if (data.output_text) {
  reply = data.output_text;
} else if (Array.isArray(data.output)) {
  for (const item of data.output) {
    if (item?.content) {
      for (const part of item.content) {
        if (part?.text) {
          reply = part.text;
          break;
        }
      }
    }
  }
}


    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
