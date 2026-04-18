const express = require('express')
const router  = express.Router()

const {login , signup ,googleLogin} = require('../controllers/authcontroller')
const {signupValidation} = require('../middleware/validationmiddleware')
router.post('/login' ,login)
router.post('/signup' , (req, res, next) => {
  console.log("BODY RECEIVED:", req.body);
  next();},signupValidation ,signup)
router.post('/google-login' , googleLogin)
module.exports = router