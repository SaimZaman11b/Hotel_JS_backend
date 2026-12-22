const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number
    },
    work:{
        type:String,
        enum:['chef','waiter','manager'],
        required:true
    },
    mobile:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    address:{
        type:String
    },
    salary:{
        type:Number,
        required:true
    },
    username:{
        required:true,
        type:String
    },
    password:{
        required:true,
        type:String
    }
});
//next functions is built in new mongoose middleware function which is called before saving the document
PersonSchema.pre('save',async function() {
    const person = this; 
    if(!person.isModified('password')) return;
    try{
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(person.password,salt);
        person.password = hashedPassword;
    }catch(err){
        throw err;
    }
});
PersonSchema.methods.comparePassword = async function(candidatePassword) {
    try{
        const isMatch = await bcrypt.compare(candidatePassword,this.password);
        return isMatch;
    }catch(error){
        throw error;
    }
}
const personModel = mongoose.model('Person', PersonSchema,'people');
module.exports = personModel;