const router = require('express').Router()
const controller = require('../controllers/profile.controller')

router.post('/profile', controller.saveProfile)
router.get('/profile/:uid', controller.getProfile)
router.delete('/profile/:uid', controller.deleteProfile)

module.exports = router
