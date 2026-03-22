const mongoose = require("mongoose");

mongoose.connect("YOUR_STRING")
.then(()=>console.log("Connected"))
.catch(err=>console.log(err));