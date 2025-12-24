const router = require('express').Router()
const controller = require('../controllers/generate.controller')

router.post('/generate', controller.generateResumeHandler)
router.post('/generate-summary', controller.generateSummaryHandler)

module.exports = router
