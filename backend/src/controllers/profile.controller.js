const { loadProfiles, saveProfiles } = require('../utils/fileStorage')

let profiles = loadProfiles()

exports.saveProfile = (req, res) => {
  const { uid, ...data } = req.body
  if (!uid) return res.status(400).json({ error: 'UID required' })

  profiles[uid] = { uid, ...data, savedAt: new Date() }
  saveProfiles(profiles)

  res.json({ success: true, profile: profiles[uid] })
}

exports.getProfile = (req, res) => {
  const profile = profiles[req.params.uid]
  if (!profile) return res.status(404).json({ error: 'Not found' })
  res.json(profile)
}

exports.deleteProfile = (req, res) => {
  delete profiles[req.params.uid]
  saveProfiles(profiles)
  res.json({ success: true })
}
