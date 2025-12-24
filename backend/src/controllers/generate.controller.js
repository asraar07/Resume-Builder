const {
  buildResumePrompt,
  buildSummaryPrompt,
} = require('../services/prompt.service')

const {
  generateResume,
  generateSummary,
} = require('../services/openai.service')

exports.generateResumeHandler = async (req, res) => {
  const { resumeText, jobDescription } = req.body

  if (!resumeText || !jobDescription) {
    return res.status(400).json({ error: 'Resume and JD required' })
  }

  const prompt = buildResumePrompt(resumeText, jobDescription)
  const text = await generateResume(prompt)

  res.json({ text })
}

exports.generateSummaryHandler = async (req, res) => {
  const { profile, jobDescription } = req.body

  if (!profile || !jobDescription) {
    return res.status(400).json({ error: 'Profile and JD required' })
  }

  const profileText = `
Skills: ${(profile.skills || []).join(', ')}
Experience: ${(profile.experience || []).map(e => e.company).join(', ')}
Education: ${(profile.education || []).map(e => e.degree).join(', ')}
`

  const prompt = buildSummaryPrompt(profileText, jobDescription)
  const summary = await generateSummary(prompt)

  res.json({ summary })
}
