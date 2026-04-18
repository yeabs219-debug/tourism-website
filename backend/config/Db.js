
const {Pool} = require('pg')
require('dotenv').config()

const pool = new Pool({
  user: process.env.DATABASE_USER,
  host: process.env.DATABASE_HOST,
  database: process.env.DATABASE_NAME,
  password : process.env.DATABASE_PASSWORD,
  port: process.env.DATABASE_PORT || 5432
})


pool.connect((err,client,release)=>{
  if(err){
   return console.error('Error acquiring client to serever' , err.stack)
  }
  console.log('succesfully connected to postgresql')
  release()
})
module.exports = pool