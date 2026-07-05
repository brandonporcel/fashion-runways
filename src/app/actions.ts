"use server";

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function searchRunways(userPrompt: string) {
  const runways = [
    {
      title: "Alexander McQueen FW 1999",
      brand: "Alexander McQueen",
      year: 1999,
      tags: ["dark", "gothic", "tailoring"],
    },
    {
      title: "Dior HC SS 2007",
      brand: "Dior",
      year: 2007,
      tags: ["romantic", "couture"],
    },
    {
      title: "Comme des Garçons SS 1997",
      brand: "Comme des Garçons",
      year: 1997,
      tags: ["avant-garde", "experimental"],
    },
    {
      title: "Prada FW 1996",
      brand: "Prada",
      year: 1996,
      tags: ["minimalism"],
    },
    {
      title: "Yohji Yamamoto SS 2003",
      brand: "Yohji Yamamoto",
      year: 2003,
      tags: ["black", "japanese", "oversized"],
    },
  ];

  const prompt = `
You are an assistant for a fashion runway website.

You can ONLY recommend runways from this list.

${JSON.stringify(runways)}

The user says:

"${userPrompt}"

Return ONLY the title of the best runway.
`;

  const response = await client.responses.create({
    model: "openai/gpt-oss-20b",
    input: prompt,
  });

  return response.output_text;
}
