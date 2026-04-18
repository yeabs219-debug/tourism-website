 const JWT = require('jsonwebtoken')
 
const generateToken = (user) => {
  return JWT.sign(
    {
      id: user.id,
      email: user.email,
      username: user.username ||null
    },
    process.env.JWT_SECRET_KEY,
    { expiresIn: '1h' }
  );
};

module.exports = generateToken;