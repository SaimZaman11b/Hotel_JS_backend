const jwt = require('jsonwebtoken');
//function to verify the jwt token and extract the user information from it
const jwtauthmiddleware = (req,res,next) => {
    //to check if token is present in the request header
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({error:'Token missing'});
    }
    const token = req.headers.authorization.split(' ')[1];
    if(!token)
        return res.status(401).json({error:'Unauthorized'});
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        return res.status(401).json({error:'Invalid token'});
    }
}
//function to generate a jwt token for a user
const generateToken = (userdata) => {
    return jwt.sign(userdata,process.env.JWT_SECRET,{expiresIn:'1h'});
}
module.exports = {jwtauthmiddleware,generateToken};