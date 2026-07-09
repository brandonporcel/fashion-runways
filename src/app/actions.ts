"use server";

import OpenAI from "openai";
import { searchRunways as searchDb, curatorNote, getRunways } from "../../lib/runways"

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function searchRunways(userPrompt: string) {
  const runways = await getRunways();

  const prompt = `
You are an assistant for a fashion runway website.

You can ONLY recommend runways from this list.

${JSON.stringify(runways.map((r) => ({ title: r.title, brand: r.brand, year: r.year, tags: r.tags })))}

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

export async function keywordSearch(query: string) {
  const results = await searchDb(query);
  const note = curatorNote(query, results);
  return { results, note };
}
