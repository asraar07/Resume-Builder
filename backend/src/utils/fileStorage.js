const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '../data/profiles.json')

function loadProfiles() {
  if (!fs.existsSync(FILE)) return {}
  return JSON.parse(fs.readFileSync(FILE, 'utf8'))
}

function saveProfiles(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2))
}

module.exports = { loadProfiles, saveProfiles }
