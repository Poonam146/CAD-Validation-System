import axios from 'axios'
import { MOCK_SUGGESTIONS } from './cadValidator'

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY

export async function getAISuggestions(errors = [], warnings = [], filename = 'design.step') {
  if (!OPENAI_API_KEY) {
    // Return mock suggestions with a slight delay to simulate API call
    await new Promise(r => setTimeout(r, 1800))
    return MOCK_SUGGESTIONS
  }

  const issueList = [...errors, ...warnings]
    .map(i => `[${i.type.toUpperCase()}] ${i.id}: ${i.title} — ${i.description}`)
    .join('\n')

  const prompt = `You are an expert CAD/mechanical design engineer. Analyze the following validation issues found in the CAD file "${filename}" and provide 5-6 concise, actionable improvement recommendations. Each suggestion should be a single sentence, technically precise, and actionable.

Issues found:
${issueList}

Provide exactly 6 recommendations as a JSON array of strings.`

  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      response_format: { type: 'json_object' },
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
    })

    const content = response.data.choices[0].message.content
    const parsed = JSON.parse(content)
    return parsed.suggestions || parsed.recommendations || MOCK_SUGGESTIONS
  } catch (err) {
    console.warn('OpenAI error, using mock suggestions:', err.message)
    return MOCK_SUGGESTIONS
  }
}
