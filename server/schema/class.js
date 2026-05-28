const mongoose = require('mongoose');

const SchoolClassSchema = new mongoose.Schema({
//makig model
    classname: { 
        type: String, 
        required: true },
    grade: { 
        type: String, 
        required: true },
    completed: { 
        type: Boolean, 
        default: false 
    }
  });
  
  module.exports = mongoose.model('SchoolClass', SchoolClassSchema);
   
  