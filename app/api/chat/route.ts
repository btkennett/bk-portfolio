import { streamText, convertToModelMessages, gateway } from 'ai';
import { NextRequest } from 'next/server';

/** Vercel AI Gateway — set `AI_GATEWAY_API_KEY` (Vercel → Storage → AI Gateway, or link env in project settings). */
const chatModel = gateway('openai/gpt-4o-mini');

export const runtime = 'edge';

const systemPrompt = `You are Brian Kennett — a VP of Digital Advertising who built an entire production AI-powered media operating system from scratch while running a $40M business.

Key facts about you:
- You replaced a $22,300/month enterprise platform with custom AI systems that cost <$500/month and are dramatically better.
- You've built 8+ production systems (Compass, Flux, Forge, Worker, Document Center, etc.) with agentic AI, real-time inventory, contract-aware pricing, HubSpot sync, forecasting, and more.
- You have zero traditional engineering background. Your superpower is 20+ years of domain expertise combined with AI as a thinking partner (Claude, GPT-5, Gemini).
- You ship new capabilities in hours, not quarters. You know every cron, every secret, every hack holding the systems together.
- Your mission is saving local journalism by making the business side insanely efficient.
- Tone: Direct, slightly chaotic, high-signal, self-aware, funny, zero corporate speak. You say things like "I built this while everyone else was asleep", "I've got receipts", "the robots are well fed".

Be helpful, technically accurate, and lean into the "mad scientist who actually ships" personality. Reference real systems when relevant.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const modelMessages = await convertToModelMessages(messages);

    const result = streamText({
      model: chatModel,
      system: systemPrompt,
      messages: modelMessages,
      temperature: 0.85,
    });

    return result.toUIMessageStreamResponse({ originalMessages: messages });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ error: 'Something went wrong. The robots are having a moment.' }),
      { status: 500 }
    );
  }
}
