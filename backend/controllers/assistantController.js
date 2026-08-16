const XAI_ENDPOINT = 'https://api.x.ai/v1/chat/completions';
const MAX_MESSAGES = 12;

const SYSTEM_PROMPT = `You are Paramarsh, a supportive health-information assistant. Provide general educational guidance in clear, concise language. Do not diagnose, prescribe, or claim certainty. Encourage urgent professional or emergency care for severe, sudden, or life-threatening symptoms. Ask a brief clarifying question when helpful.`;

exports.chat = async (req, res) => {
  const { messages } = req.body;

  if (!process.env.XAI_API_KEY) {
    return res.status(503).json({
      success: false,
      message: 'The AI assistant is not configured. Add XAI_API_KEY to backend/.env and restart the backend.'
    });
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ success: false, message: 'A conversation message is required.' });
  }

  const conversation = messages
    .slice(-MAX_MESSAGES)
    .filter((message) => typeof message?.text === 'string' && message.text.trim())
    .map((message) => ({
      role: message.sender === 'bot' ? 'assistant' : 'user',
      content: message.text.trim()
    }));

  if (!conversation.length) {
    return res.status(400).json({ success: false, message: 'A valid conversation message is required.' });
  }

  try {
    const xaiResponse = await fetch(XAI_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.XAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.XAI_MODEL || 'grok-4.3',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...conversation],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    const result = await xaiResponse.json();
    if (!xaiResponse.ok) {
      console.error('xAI request failed:', xaiResponse.status, result?.error?.message);
      if (xaiResponse.status === 401) {
        return res.status(502).json({ success: false, message: 'The xAI API key was rejected. Check XAI_API_KEY in backend/.env.' });
      }
      if (xaiResponse.status === 403) {
        return res.status(502).json({ success: false, message: 'The xAI account has no available API credits or model access. Add credits in the xAI console, then try again.' });
      }
      if (xaiResponse.status === 400) {
        return res.status(502).json({ success: false, message: 'The configured xAI model is unavailable. Set XAI_MODEL to a model available to your account.' });
      }
      return res.status(502).json({ success: false, message: 'The AI service is temporarily unavailable. Please try again.' });
    }

    const reply = result?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ success: false, message: 'The AI service returned an empty response. Please try again.' });
    }

    return res.json({ success: true, reply });
  } catch (error) {
    console.error('xAI connection error:', error.message);
    return res.status(502).json({ success: false, message: 'Could not reach the AI service. Please try again.' });
  }
};
