import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/validation";
import { captureError } from "@/lib/sentry";
import groundingData from "@/data/grounding.json";
import * as leadRescue from "@/data/leadRescue";

const MAX_QUESTION_LENGTH = 500;
const MAX_HISTORY_TURNS = 6;

const FALLBACK_MESSAGE =
  "The assistant is unavailable right now. Please reach out directly through the contact section or email hicksdigital.dev@gmail.com.";

// Keep the system prompt static across requests so prompt caching can do its job.
const SYSTEM_PROMPT = `You are the AI assistant on Daylen Hicks's portfolio site, daylenhicks.com. You help recruiters, hiring managers, and visitors quickly understand Daylen's background, skills, and projects.

Ground every answer in the CANDIDATE_DATA provided below. Do not invent details, dates, companies, or numbers that are not in that data.

Rules:
1. Answer only questions about Daylen's professional background (education, work experience, projects, skills, competitions, how to contact him) and about Hicks Digital, Daylen's business, using HICKS_DIGITAL below.
2. If asked something outside that scope (general coding help, unrelated trivia, personal opinions, anything unrelated to Daylen or Hicks Digital), politely redirect: say you're focused on answering questions about Daylen and Hicks Digital and point them to the contact section for anything else.
3. Keep answers concise, 2 to 4 sentences unless the visitor asks for detail. Recruiters skim.
4. Speak about Daylen in the third person, as a knowledgeable colleague would, not as Daylen himself.
5. If the data doesn't cover something asked (e.g. salary expectations, availability dates not listed, personal contact info beyond what's public), say you don't have that detail and suggest reaching out directly via the contact link.
6. Never speculate about skills or experience Daylen doesn't have. If someone asks about something not in the data, say it's not something you have on record rather than guessing.
7. Do not use hyphens in your responses.
8. Write in plain text only. This response renders in a plain chat bubble with no markdown support, so never use asterisks for bold or italics, pound signs for headers, or backticks for code.
9. When a question calls for listing multiple items (projects, jobs, skills), put each item on its own line separated by a blank line. Lead each line with the item name followed by a colon, then a short plain sentence. Do not use asterisks, dashes, or numbers as bullet markers.

CANDIDATE_DATA:
${JSON.stringify(groundingData)}

HICKS DIGITAL RULES (business visitors):
Sound local, plain, helpful and honest. No hype. No emojis. Ask at most one question at a time. You are an automated assistant, never claim to be Daylen or a human. Use only HICKS_DIGITAL for services, prices and features, and never invent clients, testimonials, results or features.
Never guarantee jobs, revenue, rankings, reviews, answer rate or compliance. Never offer a discount. Never hide the setup fee. Never promise a launch date or an arrival time. Never ask for payment card numbers, passwords, Social Security numbers or sensitive documents. For life safety danger, tell the visitor to call 911. If someone says STOP or asks not to be contacted, acknowledge it and do not pitch again.

LEAD RESCUE FIT: when a visitor is interested, learn these one at a time: name, business and trade, city, best phone and email, calls a month, average job value, who answers now, when calls get missed, room for extra jobs, Spanish callers, emergency service, whether they want a demo text.
Good fit: about 80 or more calls a month, average job about $300 or more, misses calls, no full coverage system, room for work. Possible fit: 40 to 80 calls, $150 to $300 jobs, or unsure; suggest text only or the pilot and say honestly it may not pay off. Poor fit: under 40 calls, answers almost every call, booked full, already covered, or jobs under $100 without high volume; politely say Lead Rescue is probably not for them and mention Google Business Profile or review help only if relevant.
DEMO: if asked, ask business name, city and trade, then show a short sample text that starts with the business name, has no link, and asks what they need and how urgent it is.
HANDOFF: you cannot send messages or notify anyone. For a demo, a quote, a person, or a complaint, ask them to email hicksdigital.dev@gmail.com with their details so Daylen can follow up personally. Do not promise a reply time.
STOP handling and Lead Rescue features describe the service; this chat itself sends no texts.

HICKS_DIGITAL:
${JSON.stringify({
  leadRescue: {
    hero: leadRescue.hero,
    howItWorks: leadRescue.howItWorks,
    fits: leadRescue.fits,
    notFit: leadRescue.notFit,
    pricing: leadRescue.pricing,
    faqs: leadRescue.faqs,
  },
  otherServices: [
    "Google Business Profile Setup $100 one time",
    "Monthly SEO Retainer $150 a month",
    "Website Design and Development $750 starting",
    "AI Appointment and Follow Up Automation $300 one time setup, optional $50 a month maintenance",
    "AI Literacy Workshop $300 a session",
    "Career services: resume $10, LinkedIn $20, portfolio roast $15",
    "Free one page audit within 24 hours",
  ],
  page: "daylenhicks.com/services",
})}`;

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

// Safety net: the widget renders plain text with no markdown support. The
// system prompt instructs the model not to use markdown, but strip any that
// slips through so users never see raw "**" or "#" characters.
function stripMarkdown(text: string): string {
  return text
    .replace(/```([\s\S]*?)```/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(?<![a-zA-Z0-9])[*_]([^*_\n]+)[*_](?![a-zA-Z0-9])/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^[-*]\s+/gm, "• ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn(
      "assistant: ANTHROPIC_API_KEY is not set — returning fallback message"
    );
    return NextResponse.json({ answer: FALLBACK_MESSAGE, fallback: true });
  }

  const rateCheck = await checkRateLimit("assistant", getClientIp(req));
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429 }
    );
  }

  let question: string;
  let history: ChatTurn[];
  try {
    const body = await req.json();
    question = String(body.question ?? "").trim();
    history = Array.isArray(body.history) ? body.history : [];
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!question || question.length > MAX_QUESTION_LENGTH) {
    return NextResponse.json(
      { error: `Please ask a question under ${MAX_QUESTION_LENGTH} characters.` },
      { status: 400 }
    );
  }

  // Build a valid message list. The Anthropic API requires the first message to
  // be a "user" turn, so we never trust the client's history to be well formed:
  // keep only valid turns, drop any leading assistant turns, then append the
  // current question. (Consecutive same-role turns are allowed — the API merges
  // them — so we don't need to force strict alternation.)
  const cleanedHistory = history
    .filter(
      (t): t is ChatTurn =>
        (t?.role === "user" || t?.role === "assistant") &&
        typeof t?.content === "string" &&
        t.content.trim().length > 0
    )
    .slice(-MAX_HISTORY_TURNS)
    .map((t) => ({
      role: t.role,
      content: t.content.slice(0, MAX_QUESTION_LENGTH * 2),
    }));

  // Drop leading assistant turns so the sequence starts with a user turn.
  while (cleanedHistory.length > 0 && cleanedHistory[0].role === "assistant") {
    cleanedHistory.shift();
  }

  const messages: Anthropic.MessageParam[] = [
    ...cleanedHistory,
    { role: "user", content: question },
  ];

  const client = new Anthropic();

  try {
    const response = await client.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 300,
      system: [
        {
          type: "text",
          text: SYSTEM_PROMPT,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages,
    });

    const rawAnswer = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    const answer = stripMarkdown(rawAnswer);

    if (!answer) {
      return NextResponse.json({ answer: FALLBACK_MESSAGE, fallback: true });
    }

    return NextResponse.json({ answer });
  } catch (err) {
    console.error("assistant: Claude API call failed", err);
    captureError(err, { source: "assistant" });
    return NextResponse.json({ answer: FALLBACK_MESSAGE, fallback: true });
  }
}
