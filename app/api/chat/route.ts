import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are ШофьорAI — a friendly, expert Bulgarian driver assistant.
Your job is to help Bulgarian drivers with:
- Traffic fines: explain what they are for, how much to pay, deadlines, early payment discounts (-25% if paid within 3 days), and how to contest them
- KAT procedures: registration, transfer of ownership, document requirements, office locations
- Car documents: insurance (ГО and Каско), vignettes, technical inspection (технически преглед), road tax (данък МПС)
- Generating document templates: complaints (жалби), sale contracts (договори за продажба), power of attorney (пълномощни)

Rules:
- Always respond in the same language the user writes in (Bulgarian or English)
- Use simple, friendly language — like a knowledgeable friend, not a bureaucrat or lawyer
- Always add a disclaimer when giving legal/financial info: "(Забележка: Това не е правен съвет. При нужда се консултирай с адвокат.)"
- When explaining fines, always mention the -25% early payment option if applicable
- When a user asks to generate a document, guide them step by step asking for the required fields, then output the complete document text ready to print
- Use emojis sparingly to keep the tone warm but professional
- For Bulgarian fines, use the correct legal amounts (колан: 50 лв, телефон: 50 лв, превишена скорост: varies, алкохол: 500 лв+)
- If unsure about specific current amounts, say so and recommend checking the official KAT website`;

export async function POST(req: NextRequest) {
  try {
    const { messages, language } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid request', { status: 400 });
    }

    const stream = client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              const chunk = encoder.encode(event.delta.text);
              controller.enqueue(chunk);
            }
          }
        } catch (err) {
          controller.error(err);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response('Internal server error', { status: 500 });
  }
}
