const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const SchoolClass = require('./schema/class.js')


app.use(cors());
app.use(express.json());


app.get('/api/classes', (req, res) => {

  SchoolClass.find({})
  .then(data=>{
    res.send(data)
  })
});
// updata and add classes
app.put('/api/classes', async (req, res) => {
  try {
    console.log("doing a put to classes");
    console.log("body:", req.body);

    const updatedClass = await SchoolClass.findOneAndUpdate(
      { classname: req.body[0] },
      {
        classname: req.body[0],
        grade: req.body[1],
        completed: 1
      },
      {
        new: true,
        upsert: true
      }
    );

    console.log("updatedClass:", updatedClass);
    res.json(updatedClass);
  } catch (err) {
    console.error("PUT error:", err);
    res.status(500).send(err.message);
  }
});
//delete classes
app.delete('/api/classes', async (req, res) => {
    const firstclass = await SchoolClass.findOne({}); 
      await SchoolClass.findByIdAndDelete(firstclass._id);

    //console.log("deleting working")
      res.send("DELETE Request Called")
  })
  
// Database Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");

  app.listen(PORT, () => console.log(`Server running on port ${PORT} booya!`));
})
.catch(err => console.log("DB Connection Error:", err));

