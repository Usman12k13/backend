const express = require("express") ;
const pasth = require ("path");
const bcrypt = require("bcrypt") ;
const app = express();
// use Ejs as the view engine
app.set("view engine" , "ejs");

app.get("/",(res , res )=>{
    res.render("login")
});

app.get("signup" ,(rest , res)=>{
    res.render("signup")
});

const port = 5000;
app.listen(port,()=>{
console.log('Server is running on port: $(port)');

})