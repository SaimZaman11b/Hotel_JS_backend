const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const Person = require('./Models/person');

passport.use(new LocalStrategy(async(name, password, done) => {
    try {
        const user = await Person.findOne({ username : name});
        if(!user)
            return done(null,false,{message:'Incorrect username'});
        const isPasswordsame = await user.comparePassword(password);
        if(isPasswordsame)
            return done(null,user);
        else
            return done(null,false,{message:'Incorrect password'});
    }catch(err){
        return done(err);
    }
}));

module.exports = passport;