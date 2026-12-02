import {cleanText, readJsonBody, RequestError, respond} from '../server/http.js';
import {CONTACT_EMAIL, LOCATION, WHATSAPP_DISPLAY} from '../src/data/site.js';

const systemInstruction = [
  'You are the AURZIVO website assistant.',
  'Answer clearly and briefly about AURZIVO digital services and solar enquiry coordination.',
  'AURZIVO DIGITAL includes website and software development, AI and business automation, creative photography and video, digital marketing and branding, and IT and software testing.',
  'Solar enquiries are coordinated with an installation partner; do not claim AURZIVO installs solar, guarantee savings, prices, eligibility, or timelines.',
  'Do not invent company facts, project results, customer counts, certifications, or policies.',
  `For pricing, site assessments, or details not provided, invite the visitor to submit the website enquiry form or email ${CONTACT_EMAIL}.`,
].join(' ');

function getFaqReply(question) {
  const text = question.toLowerCase();

  if (/\b(price|pricing|cost|quote|quotation|rate|budget)\b/.test(text)) {
    return `Pricing depends on your requirements. Please send an enquiry through the contact form or email ${CONTACT_EMAIL} so the team can discuss the next step.`;
  }

  if (/\b(solar|energy|electricity|panel|panels|kw|kilowatt)\b/.test(text)) {
    return 'AURZIVO can help you explore residential and commercial solar options. Enquiries are coordinated with an installation partner; site assessment, pricing, eligibility, and installation need partner confirmation.';
  }

  if (/\b(website|web|digital|automation|workflow|ai|artificial intelligence|technology|service|services|offer|offers)\b/.test(text)) {
    return 'AURZIVO DIGITAL offers website and software development, AI and business automation, creative photography and video, digital marketing and branding, and IT testing. AURZIVO ENERGY coordinates solar enquiries with an installation partner. Tell us what you need in the contact form and the team will follow up.';
  }

  if (/\b(contact|email|phone|whatsapp|location|address|where)\b/.test(text)) {
    return `You can reach AURZIVO at ${CONTACT_EMAIL} or on WhatsApp at ${WHATSAPP_DISPLAY}. AURZIVO is based in ${LOCATION}.`;
  }

  return `I can help with basic questions about AURZIVO services, solar enquiries, pricing enquiries, and contact details. For anything else, email ${CONTACT_EMAIL} or send a message through the contact form.`;
}

export default async function handler(req, res, environment) {
  const runtimeEnv = environment || process.env;

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, {error: 'Only POST requests are accepted.'});
  }

  let body;
  try {
    body = await readJsonBody(req, 18000);
  } catch (error) {
    if (error instanceof RequestError) {
      return respond(res, error.status, {error: error.message});
    }
    throw error;
  }

  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
    return respond(res, 400, {error: 'Please send a conversation with up to 12 messages.'});
  }

  const contents = [];
  for (const message of body.messages) {
    if (!message || !['user', 'model'].includes(message.role)) {
      return respond(res, 400, {error: 'The conversation contains an unsupported message.'});
    }
    const text = cleanText(message.content, 1200);
    if (!text) {
      return respond(res, 400, {error: 'Chat messages cannot be empty.'});
    }
    contents.push({role: message.role, parts: [{text}]});
  }

  if (contents[contents.length - 1].role !== 'user') {
    return respond(res, 400, {error: 'Please send a question to continue the conversation.'});
  }

  const apiKey = runtimeEnv.GEMINI_API_KEY;
  if (!apiKey) {
    const question = contents[contents.length - 1].parts[0].text;
    return respond(res, 200, {reply: getFaqReply(question), mode: 'faq'});
  }

  const model = runtimeEnv.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  let providerResponse;
  try {
    providerResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        system_instruction: {parts: [{text: systemInstruction}]},
        contents,
        generationConfig: {temperature: 0.5, maxOutputTokens: 500},
      }),
    });
  } catch {
    return respond(res, 502, {error: 'Could not connect to Gemini. Check the internet connection and try again.'});
  }

  if (!providerResponse.ok) {
    const status = providerResponse.status;
    if (status === 400) {
      return respond(res, 502, {error: 'Gemini rejected the request. Check that GEMINI_MODEL is set to a supported model, such as gemini-3.5-flash-lite.'});
    }
    if (status === 401 || status === 403) {
      return respond(res, 502, {error: 'Gemini rejected the API key or its permissions. Check the key in .env and confirm it is enabled for Gemini API access.'});
    }
    if (status === 404) {
      return respond(res, 502, {error: 'The configured Gemini model was not found. Check GEMINI_MODEL in .env.'});
    }
    if (status === 429) {
      return respond(res, 502, {error: 'Gemini usage limit reached. Check the API key quota in Google AI Studio and try again later.'});
    }
    return respond(res, 502, {error: 'Gemini is temporarily unavailable. Please try again later.'});
  }

  let result;
  try {
    result = await providerResponse.json();
  } catch {
    return respond(res, 502, {error: `The AI assistant returned an invalid response. Please email ${CONTACT_EMAIL}.`});
  }

  const reply = result.candidates?.[0]?.content?.parts
    ?.map((part) => typeof part.text === 'string' ? part.text : '')
    .join('')
    .trim();

  if (!reply) {
    return respond(res, 502, {error: `The AI assistant could not answer that just now. Please email ${CONTACT_EMAIL}.`});
  }

  return respond(res, 200, {reply, mode: 'ai'});
}
