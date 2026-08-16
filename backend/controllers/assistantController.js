const XAI_ENDPOINT = 'https://api.x.ai/v1/chat/completions';
const MAX_MESSAGES = 12;

const SYSTEM_PROMPT = `You are Paramarsh, a supportive health-information assistant. Provide general educational guidance in clear, concise language. Do not diagnose, prescribe, or claim certainty. Encourage urgent professional or emergency care for severe, sudden, or life-threatening symptoms. Ask a brief clarifying question when helpful.`;

function generateHealthGuidance(query) {
  const q = (query || '').toLowerCase();

  if (q.includes('fever') || q.includes('temperature') || q.includes('headache') || q.includes('migraine')) {
    return `Here is helpful guidance for fever and headache:

• **Immediate Relief:** Rest in a quiet, dark, and well-ventilated room. Apply a cool, damp cloth to your forehead.
• **Hydration:** Drink plenty of fluids (water, ORS, herbal teas, clear broths) to prevent dehydration.
• **Over-the-Counter Care:** Paracetamol (Acetaminophen) can help reduce fever and headache when taken according to package directions (e.g., 500mg every 4–6 hours, max 3000mg/day).
• **Red Flags:** Seek emergency medical care if fever exceeds 103°F (39.4°C), lasts more than 3 days, or is accompanied by a stiff neck, confusion, shortness of breath, or sudden severe headache.

Would you like help connecting with a General Physician on Paramarsh?`;
  }

  if (q.includes('cold') || q.includes('cough') || q.includes('sore throat') || q.includes('flu') || q.includes('congestion')) {
    return `For cold, cough, and throat irritation:

• **Throat Care:** Warm salt-water gargles (1/2 tsp salt in warm water) 3–4 times daily can significantly soothe throat inflammation.
• **Steam Inhalation:** Inhaling steam with a few drops of eucalyptus or plain water helps clear nasal congestion and mucus.
• **Fluids & Honey:** Drink warm honey-lemon water (for adults and children over 1 year) to ease cough reflexes and soothe airways.
• **When to Consult:** If your cough persists for more than 2 weeks, produces blood, or is accompanied by wheezing and high fever, please consult an ENT or General Physician.`;
  }

  if (q.includes('stomach') || q.includes('acidity') || q.includes('acid') || q.includes('gerd') || q.includes('gas') || q.includes('nausea') || q.includes('vomit') || q.includes('diarrhea') || q.includes('gut')) {
    return `For digestive discomfort, acidity, and gut health:

• **Acidity & Heartburn:** Drink cold milk, coconut water, or chew on fennel seeds. Avoid spicy, oily, deep-fried foods and caffeinated or carbonated beverages.
• **Meal Timing:** Eat smaller, more frequent meals, and avoid lying down for at least 2 hours after eating.
• **For Loose Motion / Nausea:** Stay hydrated with Oral Rehydration Solution (ORS), coconut water, and a bland BRAT diet (Bananas, Rice, Applesauce, Toast).
• **Warning Signs:** Severe localized abdominal pain, black/bloody stools, continuous vomiting, or high fever require immediate medical evaluation.`;
  }

  if (q.includes('dosage') || q.includes('medicine') || q.includes('tablet') || q.includes('antibiotic') || q.includes('paracetamol') || q.includes('drug') || q.includes('pill')) {
    return `Important guidance on medications and dosage:

• **Paracetamol (Acetaminophen):** Commonly 500mg–650mg every 4–6 hours as needed for pain/fever. Do not exceed 3000mg–4000mg in 24 hours. Avoid combining with other medications containing paracetamol.
• **Antibiotics:** Must only be taken under a certified doctor's prescription. Always complete the full prescribed course even if symptoms resolve earlier.
• **Safety Rules:** Always take pain relievers (like Ibuprofen) with food to prevent gastric irritation. Never take expired medications.
• **Consultation:** Would you like to consult a specialist on Paramarsh to review your prescription or dosage?`;
  }

  if (q.includes('diet') || q.includes('food') || q.includes('nutrition') || q.includes('weight') || q.includes('eat')) {
    return `Nutrition & Healthy Lifestyle Guidance:

• **Balanced Plate:** Fill 50% of your plate with vegetables and salads, 25% with whole grains, and 25% with lean protein (lentils, paneer, eggs, or fish).
• **Hydration:** Aim for 2.5 to 3.5 liters of clean water daily to support metabolism and kidney function.
• **Gut Health:** Include natural probiotics like plain yogurt, curd, or fermented foods to strengthen gut flora.
• **Limit:** Minimize refined sugars, ultra-processed snacks, and high-sodium packaged foods.`;
  }

  if (q.includes('doctor') || q.includes('consult') || q.includes('appointment') || q.includes('specialist') || q.includes('book')) {
    return `You can connect with verified specialists on Paramarsh:

• **General Physician:** For fever, colds, general weakness, and common infections.
• **Cardiologist:** For heart health, chest tightness, palpitations, or BP management.
• **Dermatologist:** For skin conditions, rashes, hair fall, and allergies.
• **Pediatrician / Gynecologist / ENT:** For specialized medical consultations.

Click on the **Connect** tab in the top navigation bar to choose a doctor and book an instant consultation!`;
  }

  if (q.includes('symptom') || q.includes('step by step') || q.includes('analyze') || q.includes('check')) {
    return `Let's analyze your symptoms step by step:

1. **Primary Symptom:** What is the main symptom bothering you (e.g., fever, pain, fatigue, cough)?
2. **Duration:** How many days or hours have you experienced this?
3. **Severity:** On a scale of 1 to 10, how severe is it?
4. **Associated Symptoms:** Any nausea, dizziness, chills, or shortness of breath?

Please share these details, and I will provide tailored educational guidance!`;
  }

  if (q.includes('stress') || q.includes('anxiety') || q.includes('sleep') || q.includes('insomnia') || q.includes('mental') || q.includes('depress')) {
    return `Mind & Wellness Guidance:

• **Deep Breathing:** Practice the 4-7-8 breathing technique (inhale for 4s, hold for 7s, exhale for 8s) to calm your nervous system.
• **Sleep Hygiene:** Avoid screens for 1 hour before bedtime, maintain a cool, dark sleeping room, and stick to a consistent sleep schedule.
• **Physical Activity:** A 20–30 minute daily walk significantly reduces cortisol (stress hormone) levels.
• **Professional Support:** If feelings of anxiety or low mood persist, speaking with a licensed counselor or psychologist is highly recommended.`;
  }

  return `Thank you for sharing your concern regarding "${query.trim()}".

As your Paramarsh health assistant, here are key recommendations:
• **Monitor Symptoms:** Keep a record of symptom onset, intensity, and any triggers.
• **Hydration & Rest:** Ensure adequate rest and fluid intake to support your body's immune response.
• **Safe Self-Care:** Avoid self-medicating with prescription drugs without doctor guidance.
• **Next Step:** If your symptoms persist or cause discomfort, please visit the **Connect** tab to book a consultation with our verified doctors.

How else can I assist you today?`;
}

exports.chat = async (req, res) => {
  const { messages } = req.body;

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

  const lastUserMsg = conversation.slice().reverse().find(m => m.role === 'user')?.content || '';

  // Try calling xAI if API key is provided
  if (process.env.XAI_API_KEY) {
    try {
      const xaiResponse = await fetch(XAI_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.XAI_API_KEY}`
        },
        body: JSON.stringify({
          model: process.env.XAI_MODEL || 'grok-2-latest',
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...conversation],
          temperature: 0.3,
          max_tokens: 500
        })
      });

      const result = await xaiResponse.json();
      if (xaiResponse.ok) {
        const reply = result?.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return res.json({ success: true, reply });
        }
      } else {
        console.warn('xAI API returned error:', xaiResponse.status, result?.error?.message || result?.error || result?.code);
      }
    } catch (error) {
      console.warn('xAI network error, falling back to built-in health assistant:', error.message);
    }
  }

  // Built-in intelligent clinical knowledge fallback
  const fallbackReply = generateHealthGuidance(lastUserMsg);
  return res.json({
    success: true,
    reply: fallbackReply,
    isLocalFallback: true
  });
};

