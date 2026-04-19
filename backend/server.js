const express = require('express');
const cors = require('cors');
const hpp = require('hpp');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const JWT = require('jsonwebtoken')
require('dotenv').config()
const {OAuth2Client} = require('google-auth-library')
const client = new OAuth2Client(process.env.CLIENT_ID);
const authRoutes = require('./routes/authRoutes')
const bookingsRoutes = require("./routes/bookings");
const tripsRoute = require('./routes/tripsroute.js')

const app = express()
app.use(cors())
app.use(hpp())
app.use(helmet())
app.use(express.json())
app.use('/api/auth' , authRoutes)
app.get('/',(req ,res)=>{
  res.send('API working')
})
app.use("/bookings", bookingsRoutes);
app.use("/trips", tripsRoute);

const pool = require('./config/Db.js')

app.get('/' , (req,res)=>{
  res.send('APi Working')
})


app.get('/profile' ,authenticateToken ,(req,res)=>{
  res.json({message : `welcome ${req.user.username ||req.user.email}`})

})
app.get
function authenticateToken(req,res,next){
  const authHeader =  req.headers['authorization']
  const token  = authHeader && authHeader.split(' ')[1]

  if(!token){
    return res.sendStatus(401)
  }
  JWT.verify (token , process.env.JWT_SECRET_KEY , (err ,user) =>{
    if(err) return res.sendStatus(403)
    req.user = user
  next()
  console.log('SIGN SECRET:', process.env.JWT_SECRET_KEY)
  })
}
app.listen(5000 , ()=>{
  console.log('server is running')
})