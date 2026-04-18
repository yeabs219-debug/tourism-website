const {body} = require('express-validator')

exports.signupValidation =[
  body('fullName').notEmpty().withMessage('Full name is required'),
  body('username').notEmpty().withMessage('userName is required'),
  body('email').isEmail().withMessage('invalid email address')
        // invalid domain check
          .custom(email=>{
          const domain = email.split('@')[1]
          if(!['gmail.com', 'yahoo.com' , 'outlook.com'].includes(domain)){
            throw new Error('Email domain not allowed')
          }
          return true
        }),
  //check invalid phone numbers 
  body('PhoneNumber').matches(/^09\d{8}$/).withMessage('Phone number must be 10 digits starting with 09'),
  //age must be above 16 function
  body('dob').notEmpty().withMessage('date of birth is required'),
  body('location').notEmpty().withMessage('Location is required'),
  body('password').isLength({min: 8}).withMessage('password must be atleast 8 characters long')
  .matches(/[A-Z]/).withMessage('password must contain atleast one uppercase letter')
  .matches(/[a-z]/).withMessage('password must contain atleast one lowercase letter')
  .matches(/[0-9]/).withMessage('password must contain atleast one  number')
  .matches(/[-_!@#$%^&*()_+|~=`{}\[\]:";'<>?,./]/).withMessage('password must contain atleast one special character')
  ,
  body('gender').notEmpty().withMessage('gender is required')
],async (req,res)=>{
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
    if(users.some(u => u.email === email )){
      return res.status(401).json({message: 'email already exists'})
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
    res.json(newUser.rows[0])
    console.log(req.body);
    }catch (err) {
      console.error(err.message);
      res.status(500).send('Error creating user');
    }
  }