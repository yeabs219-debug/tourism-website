const pool = require('../config/Db')
const bcrypt = require('bcryptjs')
const JWT = require('jsonwebtoken')
const {validationResult} = require('express-validator');
const generateToken = require('../utils/token') 

exports.signup = (async (req,res)=>{
     const errors =validationResult(req);
     if(!errors.isEmpty()){
      return res.status(400).json({errors: errors.array()})
     }
    const {fullName,username,PhoneNumber,email, gender ,dob, password ,location} = req.body;

    const birthDate = new Date(dob);
    const today = Date.now()
    const age = new Date(today -birthDate.getTime()).getUTCFullYear() -1970
    if(age<16){
      return res.status(401).json({message :'your age must be greater than 16'})
    }
    const userexists = await pool.query('SELECT * FROM USERS WHERE username = $1 or email = $2', [username , email])
    if(userexists.rows.length >0){
      return res.status(401).json({message: 'username or email already exists'})
    }
    const salt = await bcrypt.genSalt(10)
    const hashedpassword  = await bcrypt.hash(password,salt);

    try {  
        const newUser = await pool.query(
        `INSERT INTO users (fullname, username, email, phonenumber,gender , dob, location, hashedpassword)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *`,
      [fullName, username, email, PhoneNumber, gender ,dob, location, hashedpassword]
      )
      const token = generateToken(newUser.rows[0])

    res.json({
     message: 'signup successful',
      token
    })
    console.log(req.body);
    }catch (err) {
      console.error(err.message);
      res.status(500).send('Error creating user');
    }
  })

exports.googleLogin = (async(req,res)=>{
const {credential } =req.body ;
try{
  const ticket = await client.verifyIdToken({
    idToken: credential  , 
    audience : process.env.CLIENT_ID
  })
  const payload = ticket.getPayload();
  const{email , name } = payload
  let result = await pool.query(
    'SELECT * from users Where email = $1', [email]
  )
  let user = result.rows[0]
  if(!user){
    const newuser = await pool.query(
        `INSERT INTO users (name, email)
        VALUES ($1, $2)
        RETURNING *`,
      [name, email]
      )
  user = newuser.rows[0]
  }
  const token = generateToken(user)
  res.json({token})
  }catch (error){
  res.status(401).json({message:'invalid google token'})
}
})

exports.login = async (req ,res) =>{
  const {username , password} = req.body;
  const result = await pool.query(
    'SELECT * FROM users WHERE username = $1', 
    [username]
  )
  const user =  result.rows[0]
  if(!user){
    return res.status(401).json({message : 'user not found'})
  }
  const ismatch = await bcrypt.compare(password , user.hashedpassword)

  if(!ismatch){
    return res.status(401).json({message: 'invalid credientials'})
  }
  const token = generateToken(user)

const payload = token.split('.')[1]
const decoded = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
console.log(decoded)
res.json({message : 'login successful', token})
}