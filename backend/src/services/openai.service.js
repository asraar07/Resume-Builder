const client = require('../config/openai')

async function generateResume(prompt) {
  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are an expert resume writer.' },
      { role: 'user', content: prompt },
    ],
  })

  return completion.choices[0].message.content
}

async function generateSummary(prompt) {
  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You write professional resume summaries.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.3,
    max_tokens: 200,
  })

  return completion.choices[0].message.content.trim()
}

module.exports = {
  generateResume,
  generateSummary,
}
